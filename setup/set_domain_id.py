#!/usr/bin/env python3
"""設定自己的 ROS_DOMAIN_ID：先聽網路上有沒有人用同一個號碼，沒有才寫進 ~/.bashrc。

用法：python3 set_domain_id.py          # 問你的號碼（點名單上的），檢查，再寫進 ~/.bashrc
     python3 set_domain_id.py --list   # 只看現在有哪些號碼在用，什麼都不改

怎麼檢查（W05 講義有圖）：
  每個 ROS 2 程式大約每 3 秒會在網路上喊一次「我在這裡」（multicast，239.255.0.1）。
  喊在哪一個 port，由 ROS_DOMAIN_ID 決定：port = 7400 + 250 × 號碼。
  所以聽哪個 port 有聲音，就知道哪個號碼有人在用，也看得到對方的 IP。
聽不到的情況（所以「沒聽到」不等於「一定沒人用」，號碼還是以點名單為準）：
  對方沒有開任何 ROS 2 程式；VM 或 WSL 用 NAT；Wi-Fi 擋掉 multicast；對方設了 LOCALHOST；
  WSL 2 用 mirrored 但 Windows 的防火牆沒開（依 Microsoft 的文件，沒有實測）。
  用 NAT 或 LOCALHOST 的人本來就不會和別人互相干擾。
ROS 1 沒有對應的東西（ROS 1 用 ROS_MASTER_URI 指定要連哪一台）。
"""
import os
import re
import select
import shutil
import socket
import subprocess
import sys
import tempfile
import time

FIRST, LAST = 1, 99          # 點名單的號碼。0 是沒有設定時的預設值，不能用；Linux 上超過 101 可能會撞到系統用的 port
GROUP = '239.255.0.1'        # DDS 規定的 multicast 位址
LISTEN = 5.0                 # 聽幾秒。每 3 秒喊一次，5 秒一定聽得到一次（網路沒有掉封包的話）
BASHRC = os.path.expanduser('~/.bashrc')
SETTING = re.compile(r'''^(export\s+)?ROS_DOMAIN_ID=["']?\d*["']?\s*(#.*)?$''')   # 已經設好的行（縮排的不算：可能寫在 if 裡面）
BLOCK_END = re.compile(r'^\s*(;;\s*)?(fi|else|elif|done|esac|\}|\))(?!\w)')
PLACEHOLDER = re.compile(r'^\s*#\s*export ROS_DOMAIN_ID=<')                            # setup_jazzy.sh 留的提示


def my_addresses():
    """這台電腦的 IPv4 位址（不含 127.0.0.1）。"""
    out = subprocess.run(['hostname', '-I'], capture_output=True, text=True).stdout.split()
    return [ip for ip in out if ':' not in ip]


def listen(numbers, seconds):
    """聽這些號碼，傳回 {號碼: {喊的人的 IP, …}}；一個都沒辦法聽的時候傳回 None。"""
    socks = {}
    for number in numbers:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)   # 自己的 ROS 2 程式也在聽同一個 port：一起用
        try:
            s.bind((GROUP, 7400 + 250 * number))
        except OSError:
            s.close()
            continue
        joined = 0
        for ip in my_addresses():   # 每張網路卡都要說一次「我要聽」
            try:
                s.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, socket.inet_aton(GROUP) + socket.inet_aton(ip))
                joined += 1
            except OSError:
                pass
        if joined:
            socks[s] = number
        else:
            s.close()
    if not socks:
        return None
    heard = {}
    end = time.monotonic() + seconds
    while (left := end - time.monotonic()) > 0:
        for s in select.select(list(socks), [], [], left)[0]:
            data, (ip, _) = s.recvfrom(65535)
            if data.startswith(b'RTPS'):   # DDS 的封包都是這四個字開頭
                heard.setdefault(socks[s], set()).add(ip)
    for s in socks:
        s.close()
    return heard


def others(heard, number):
    """用這個號碼的其他電腦（去掉自己）。"""
    mine = set(my_addresses())
    return sorted(ip for ip in heard.get(number, ()) if ip not in mine and not ip.startswith('127.'))


def ask():
    """問到一個可以用的號碼為止。"""
    while True:
        text = input(f'請輸入點名單上你的號碼（{FIRST}～{LAST}）：').strip()
        if text.isascii() and text.isdigit() and FIRST <= int(text) <= LAST:
            return int(text)
        print(f'「{text}」不行，要輸入 {FIRST} 到 {LAST} 的整數。')


def warn_taken(number, ips):
    print(f'\n警告：{number} 號有人在用：{"、".join(ips)}')
    print('   先核對點名單：')
    print('   ・看錯或打錯：重新輸入正確的號碼。')
    print('   ・號碼沒有錯：可能是對方設錯，請告訴老師。不要自己挑一個號碼，會撞到點名單上的另一位同學。')
    print('   （如果那是你自己的另一台電腦，先把那台的 ROS 2 程式關掉，再執行一次。）')
    print('   ~/.bashrc 沒有改。要離開按 Ctrl-C。\n')


def new_text(old, number):
    """把設定換成新的號碼。傳回 (新的內容, 看不懂、沒有動的行)。"""
    line = f'export ROS_DOMAIN_ID={number}'
    lines = old.split('\n')
    if lines[-1] == '':
        lines.pop()
    # 縮排的、和別的東西寫在同一行的設定：不動它，把新的設定放在最後面，後面的才算數
    odd = [x for x in lines if 'ROS_DOMAIN_ID=' in x and not SETTING.match(x) and not x.lstrip().startswith('#')]
    result = [line if SETTING.match(x) or PLACEHOLDER.match(x) else x for x in lines]   # 只換號碼，不刪行
    last = max((i for i, x in enumerate(result) if 'ROS_DOMAIN_ID=' in x and not x.lstrip().startswith('#')), default=-1)
    # 最後一個設定不是新的，或後面還有 fi、}、) 這類結尾（可能寫在 if、case 或 function 裡面，不一定會執行）：在最後面再加一行
    if last < 0 or result[last] != line or any(BLOCK_END.match(x) for x in result[last + 1:]):
        result.append(line)
    return '\n'.join(result) + '\n', odd


def bash_ok(text):
    """bash 看得懂嗎（只檢查語法，不執行）。"""
    return subprocess.run(['bash', '-n'], input=text.encode('utf-8', 'surrogateescape'), capture_output=True).returncode == 0


def write_bashrc(number):
    backup = ''
    path = os.path.realpath(BASHRC)   # .bashrc 是連結的話，改它指到的那個檔
    old = ''
    if os.path.exists(path):
        with open(path, encoding='utf-8', errors='surrogateescape', newline='') as f:
            old = f.read()
        if not os.path.exists(BASHRC + '.before_domain_id'):   # 只留第一次的備份，不要被改過的蓋掉
            shutil.copy2(path, BASHRC + '.before_domain_id')
        backup = '（最早的檔案備份在 ~/.bashrc.before_domain_id）'
    text, odd = new_text(old, number)
    if bash_ok(old) and not bash_ok(text):   # 萬一改壞了：原本的都不動，只在最後面加一行
        text = old.rstrip('\n') + f'\nexport ROS_DOMAIN_ID={number}\n'
    fd, tmp = tempfile.mkstemp(prefix='.bashrc.', dir=os.path.dirname(path))
    with open(fd, 'w', encoding='utf-8', errors='surrogateescape', newline='') as f:
        f.write(text)
    if os.path.exists(path):
        shutil.copymode(path, tmp)
    else:
        os.chmod(tmp, 0o644)
    os.replace(tmp, path)   # 一次換掉：中途斷電也不會只剩半個檔
    return odd, backup


def daemon(action, number):
    """ros2 daemon 是 ros2 指令用的背景程式，它也會一直喊「我在這裡」：打開它，別人就查得到這個號碼。"""
    if shutil.which('ros2'):
        try:
            subprocess.run(['ros2', 'daemon', action], env={**os.environ, 'ROS_DOMAIN_ID': str(number)},
                           stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
        except subprocess.TimeoutExpired:
            pass   # 打不開也沒關係：號碼照樣可以設定，只是別人比較查不到


def show_list():
    print(f'聽 {LISTEN:.0f} 秒，看哪些號碼有人在用……')
    heard = listen(range(0, LAST + 1), LISTEN)
    if heard is None:
        sys.exit('沒有連上網路，沒辦法聽。')
    mine = set(my_addresses())
    for number in sorted(heard):
        ips = [ip + ('（這台）' if ip in mine else '') for ip in sorted(heard[number]) if not ip.startswith('127.')]
        if ips:
            print(f'  {number:2d} 號：{"、".join(ips)}{"   ← 0 是沒有設定" if number == 0 else ""}')
    if not heard:
        print('  一個都沒聽到。')


def main():
    if sys.argv[1:] == ['--list']:
        return show_list()
    if sys.argv[1:]:
        sys.exit(__doc__)
    before = os.environ.get('ROS_DOMAIN_ID', '')
    print(f'現在的 ROS_DOMAIN_ID：{before or "還沒設"}；這台電腦的 IP：{"、".join(my_addresses()) or "沒有網路"}')
    while True:
        number = ask()
        print(f'聽 {LISTEN:.0f} 秒，看 {number} 號有沒有人在用……')
        heard = listen([number], LISTEN)
        if heard is None:
            print('沒有連上網路，這次沒辦法檢查。先照點名單設定，連上網路後再執行一次。')
            break
        if ips := others(heard, number):
            warn_taken(number, ips)
            continue
        # 先占位再聽一次：兩個人剛好同時設同一個號碼時，兩邊都會發現
        if before.isdigit() and int(before) != number:
            daemon('stop', before)   # 不然舊的號碼會一直有人喊
        daemon('stop', number)
        daemon('start', number)
        try:
            ips = others(listen([number], LISTEN) or {}, number)
        except KeyboardInterrupt:
            daemon('stop', number)   # 不要了：不占著這個號碼
            raise
        if ips:
            daemon('stop', number)
            warn_taken(number, ips)
            continue
        print(f'沒聽到別人用 {number} 號。')
        break
    try:
        odd, backup = write_bashrc(number)
    except OSError as e:
        sys.exit(f'寫不進 ~/.bashrc：{e.strerror}（{e.filename}）。沒有改。')
    print(f'完成：已寫進 ~/.bashrc：export ROS_DOMAIN_ID={number}{backup}')
    for line in odd:
        print(f'   這一行看不懂，沒有動它，新的設定放在最後面：{line.strip()}')
    print('開一個新的終端機，再用 echo $ROS_DOMAIN_ID 確認。已經開著的終端機要執行：source ~/.bashrc')


if __name__ == '__main__':
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        sys.exit('\n離開，~/.bashrc 沒有改。')
