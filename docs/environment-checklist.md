# 環境檢查表（第 1 週發下；用自己筆電的人第 2 週上課前完成，用教室電腦的人第 2 週在教室完成）

課程用 **ROS 2 Jazzy**，作業系統是 **Ubuntu 24.04**，一律在虛擬機（VM）裡執行。

## A. 學校電腦（Windows 11 + VMware Workstation）

1. **取得 VM 映像**：兩種方式並行。
   - **提前下載（建議）**：從 MEGA 下載 [ros2vm-20261223b.zip](https://mega.nz/file/NZQBjBKR#yGqrmi0MKSQc6nppDUusRA_A4jaOkpSRNEwwBQaOHYk)（約 5 GB）。**要用 Mac（Apple Silicon，M 系列晶片）上課的人不要下載**：這個映像在上面開不起來，請直接看 B。自備筆電的人直接下載到筆電；用教室電腦的人，先在家下載到自己的隨身碟，上課時再複製到下面第 2 點的那一槽。不要等到上課當天：全班同時下載會很慢；MEGA 的免費下載也有流量上限，可能會中途暫停，要等一段時間才能繼續。
   - **隨身碟要多大**：映像壓縮檔約 5 GB，解開後約 13 GB。至少 8 GB（放得下壓縮檔），建議 16 GB。
   - **隨身碟要格式化成 exFAT**：FAT32 放不下超過 4 GB 的檔案，VM 映像會複製失敗；NTFS 在 Mac 上只能讀、不能寫。exFAT 在 Windows 和 Mac 上都能讀寫。
   - **現場複製**：來不及下載的同學，上課時用老師帶的隨身碟複製。
   - **下載完先核對**：檔名 `ros2vm-20261223b.zip`，大小 5,021,582,791 位元組。在 Windows 的 PowerShell 執行下面這行（先 `cd` 到檔案所在的資料夾），印出的 `Hash` 要和下面的 SHA256 相同（大小寫不同沒關係）。不同就是沒下載完整，請重新下載。
     ```powershell
     Get-FileHash .\ros2vm-20261223b.zip
     ```
     SHA256：`754b1708bf9ea97719dc827984257e844885a3c27ae6bb5adcdb5839e93c0647`
2. **放在不會被還原的磁碟**：教室電腦裝有還原卡，重開機會清掉大部分的磁碟。VM 一律放在老師指定、不會被還原的那一槽（上課時說明）。
   **先把壓縮檔複製到這一槽，在這一槽解壓縮**，再做第 3 點。不要在隨身碟上解壓縮（16 GB 放不下壓縮檔加上解開的 VM），也不要直接在壓縮檔裡點 `.vmx`。用自己筆電的人，解壓縮到自己的硬碟就好。
   解開後會有一個 `ros2vm` 資料夾；用檔案總管的「解壓縮全部」時，外面可能多包一層和壓縮檔同名的資料夾。
   作業請另存到 git 或隨身碟。
3. **開啟 VM**：在 VMware 裡選「Open a Virtual Machine」（開啟虛擬機），再選 `ros2vm` 資料夾裡的 **`ros2vm.vmx`**。資料夾裡有幾個名字很像的檔案，所以從 VMware 裡開，不要在資料夾裡找來點。
   第一次開機時，如果 VMware 問這台 VM 是移動還是複製來的（`This virtual machine might have been moved or copied.`），**請選「I Copied It」（我已複製）**。
   這樣每台 VM 會有不同的網路卡位址，全班才不會互相衝突。
   如果跳出 `side channel mitigations` 的訊息，意思是能用、會慢一點，關掉這個訊息就好。
   如果跳出 `Removable Devices` 的提示，意思是 USB 等裝置可以接到這台 VM，按 `OK` 就好。
   如果 VMware 說 `Intel VT-x is disabled` 或 `AMD-V is disabled`，表示電腦的虛擬化功能沒有打開，要在 BIOS（UEFI）設定裡打開。每個廠牌的位置不同，不會改的話請老師協助。
4. **VM 設定**：記憶體 4 GB、處理器 2 核以上。2026-12 在 x86 的測試 VM 上，這個設定跑得完整門課的範例，包括第 12–14 週的 Gazebo 和 Nav2；教室電腦的速度等第一堂課確認。
5. **3D 加速**：映像預設是**關閉**，不要自己打開（教室電腦沒有獨立顯卡）。第一堂課會在教室確認一次。
   如果某個程式的視窗是黑的（例如 RViz、Gazebo），在開那個程式的終端機執行 `export LIBGL_ALWAYS_SOFTWARE=1`，再開一次程式，改用軟體繪圖。這行只對**同一個終端機**有效；每次都需要的話，把它加到 `~/.bashrc` 最後一行。如果開機後整個畫面都是黑的，請老師協助。
6. **帳號密碼**：上課時公布。
7. **課程程式碼**：VM 裡已經放好，在 `~/ros2_ws/src/ros_course`。每週上課前照下方「每週上課前：更新程式碼」做。自己的作業不要改在 `ros_course` 裡，請在 `~/ros2_ws/src/` 底下另開套件，否則 `git pull` 會衝突。

## B. 自己的筆電

| 你的電腦 | 做法 |
|---|---|
| Windows（Intel／AMD） | 安裝 VMware Workstation Pro（17 或更新版，個人使用免費。新版改用年份命名，例如 25H2）。先註冊並登入 Broadcom 帳號，再打開[下載頁](https://support.broadcom.com/group/ecx/productdownloads?subfamily=VMware%20Workstation%20Pro&freeDownloads=true)，然後照 A 的步驟做 |
| Mac（Apple Silicon，M 系列晶片） | 不能用 A 的映像（架構不同），請看下方「Mac（Apple Silicon）」 |
| Mac（Intel） | 安裝 VMware Fusion 26H2，macOS 要 15（Sequoia）以上，下載頁見下方「Mac（Apple Silicon）」第 1 點。照 A 的步驟做（核對檔案用 `shasum -a 256 檔名`；開啟 VM 是選單的「File → Open…」）。這門課沒有在 Intel Mac 上測過。官方說下一個大版本起不再支援 Intel Mac，所以裝好 26H2 後不要升級到下一個大版本 |
| 已經裝好 Ubuntu 24.04 | 照下方「自己安裝的人：取得程式碼」做（執行 `setup_jazzy.sh` 時**不要加 sudo**） |

**硬碟要留 25 GB 以上**，Windows 和 Mac 都一樣：實測 VM 裝好後約佔 13 GB，下載的檔案另外 4～5 GB（Windows 是映像壓縮檔，Mac 是 Ubuntu 安裝檔），VM 用久了還會再變大。

### Mac（Apple Silicon）

> 2026-12-22～23 用 **VMware Fusion 26H2** 從頭實測過（Mac mini M4 Pro、macOS 27.3、Ubuntu 24.04.5）。比較舊的 Mac 會慢一些。Mac 沒有現成的映像，請照下面的步驟自己安裝。

1. **虛擬機軟體**：統一用 **VMware Fusion**（個人使用免費，操作和教室的 VMware 一樣；要登入 Broadcom 帳號才能下載，請選最新版（Intel Mac 選 26H2），實測用的是 26H2；macOS 27 一定要用 26H2 以上，舊版在中文介面的 macOS 27 上安裝時會當掉）。macOS 要 15（Sequoia）以上，太舊請先更新。UTM、Parallels 等其他虛擬機軟體這門課沒有測過，請不要用。
   **Fusion 的下載頁在 Broadcom 網站上不好找**：先註冊並登入 Broadcom 帳號，再直接打開 <https://support.broadcom.com/group/ecx/productdownloads?subfamily=VMware%20Fusion&freeDownloads=true>。下載前要先同意條款。
2. **作業系統映像**：一定要下載 **ARM64（arm64）** 版的 Ubuntu 24.04。ubuntu.com 下載頁預設給的是 x86（amd64）版，用不了。到官方目錄下載（約 4 GB）：
   <https://cdimage.ubuntu.com/releases/noble/release/>
   選檔名結尾是 **`-desktop-arm64.iso`**、版本號最大的那個（例如 `ubuntu-24.04.5-desktop-arm64.iso`），不要選 Raspberry Pi 用的 `.img.xz`。下載後用同一頁的 `SHA256SUMS` 核對：在 Mac 的「終端機」執行 `shasum -a 256 檔名`（較新的 macOS 也可以用 `sha256sum 檔名`），結果要和 `SHA256SUMS` 裡那一行相同。
3. **VM 設定**：記憶體 4 GB、處理器 2 核以上、硬碟 30 GB 以上。
   **Fusion 預設的硬碟只有 20 GB，不夠用**：建立 VM 的最後一頁先不要按「Finish」，按「**Customize Settings**」，把硬碟（Hard Disk）改成 30 GB、記憶體改成 4 GB（預設 6 GB，Mac 的記憶體夠大可以不改）。「Accelerate 3D Graphics」預設是關的，不用打開。改完（硬碟那頁有「Apply」就先按）關掉設定視窗，再啟動 VM，開始安裝 Ubuntu。
4. **如果裝的是 Server 版（沒有桌面）**：先執行 `sudo apt-get -o DPkg::Lock::Timeout=600 install -y ubuntu-desktop-minimal` 再重開機，否則烏龜視窗開不出來。
5. **Mac 和 VM 之間的複製貼上**：剛裝好時不能用，在 VM 的終端機執行下面兩行，重開機後就可以，VM 桌面也會跟著視窗大小縮放。
   ```bash
   sudo apt-get -o DPkg::Lock::Timeout=600 install -y open-vm-tools-desktop
   sudo reboot
   ```
   在那之前，可以用 VM 裡的 Firefox 打開這份檢查表來複製指令：<https://github.com/Waywrong/ros_course/blob/ros2/docs/environment-checklist.md>
6. 照下方「自己安裝的人：取得程式碼」做（執行 `setup_jazzy.sh` 時**不要加 sudo**），再照「每週上課前：更新程式碼」做一次，最後做 C 的檢查。
7. **第 12–14 週的 Gazebo**：在 M4 Pro 上用 4 GB、2 核、不開 3D 加速，Gazebo 可以跑：第 12 週開 Gazebo 視窗約是真實時間的 0.9 倍速，第 14 週 Gazebo 視窗、Nav2、RViz 一起開約 0.6 倍速，CPU 滿載，可用記憶體剩約 1.3 GB。覺得慢的話，這幾週開課程的模擬時都可以加上 `gui:=false`，不開 Gazebo 視窗（第 14 週從約 0.6 倍變成約 0.8 倍）：第 12、13 週是 `ros2 launch w12_gazebo avoid.launch.py gui:=false`，第 14 週再多加 `avoid:=false`。TurtleBot3 官方的 `turtlebot3_world.launch.py` 沒有這個參數，加了沒有作用。第 14 週也可以改用不需要 Gazebo 的輕量模擬（`sim:=loopback`），上課時會說明。

### 自己安裝的人：取得程式碼

不是用老師的 VM 映像的人（Mac、自己裝好的 Ubuntu 24.04），先取得課程程式碼，再執行安裝腳本：

```bash
sudo apt-get -o DPkg::Lock::Timeout=600 install -y git    # 剛開機時系統可能正在自動更新，這樣會等它完成
git clone -b ros2 https://github.com/Waywrong/ros_course.git ~/ros2_ws/src/ros_course
bash ~/ros2_ws/src/ros_course/setup/setup_jazzy.sh      # 不要加 sudo，需要時腳本會自己問密碼
```

**不要升級到 Ubuntu 26.04**：系統用一陣子後可能自己跳出「Ubuntu 26.04 LTS Upgrade Available」，請選不要升級。課程用的 ROS 2 Jazzy 要在 24.04 上，升級後課程環境會壞掉。執行下面這行可以關掉這個提示（一般的「軟體更新」可以照常安裝）：

```bash
sudo sed -i 's/^Prompt=.*/Prompt=never/' /etc/update-manager/release-upgrades
```

**跳出「internal error」視窗**：有些程式（例如第 14 週的 Nav2）按 Ctrl-C 關閉時自己會當掉，Ubuntu 就可能跳出這個視窗。不影響已經做完的操作，關掉就好。

裝好之後**開一個新的終端機**，照下面「每週上課前：更新程式碼」做一次（第一次建置課程程式碼），再做 C 的檢查。之後每週上課前也要更新一次程式碼。

## 每週上課前：更新程式碼

```bash
cd ~/ros2_ws/src/ros_course
git branch --show-current     # 要印出 ros2。印出 main 表示 clone 時少了 -b ros2（那是 ROS 1 的舊版），先執行 git switch ros2
git pull
cd ~/ros2_ws && colcon build --symlink-install
```

建置完要**開一個新的終端機**，新一週的套件才找得到；否則 `ros2 run` 會出現 `Package not found`。

**`git pull` 失敗時**（例如你改過 `ros_course` 裡的檔案）：先把想留下的檔案複製到別的資料夾，再執行下面兩行，換成老師最新的版本。**這會丟掉你在 `ros_course` 裡的所有修改。**

```bash
cd ~/ros2_ws/src/ros_course
git fetch origin && git reset --hard origin/ros2
```

## C. 開機後的檢查（全部打勾才算完成；烏龜那兩項第 3 週上課時再做也可以）

- [ ] 開一個終端機，執行 `ros2 --help` 有出現說明
- [ ] 執行 `ros2 pkg prefix w04_pubsub` 有印出路徑（課程程式碼已經建置好）。出現 `Package not found` 的話，照上面「每週上課前：更新程式碼」做一次，再開一個新的終端機
- [ ] `ros2 run turtlesim turtlesim_node` 有出現烏龜視窗
- [ ] 另開一個終端機，執行 `ros2 run turtlesim turtle_teleop_key`，用方向鍵可以讓烏龜移動
- [ ] 設定 `ROS_DOMAIN_ID`，用**點名單上你的號碼**（1–99，每人不同，點名時告知）。先照上面「每週上課前：更新程式碼」做一次，再執行：
  ```bash
  python3 ~/ros2_ws/src/ros_course/setup/set_domain_id.py
  ```
  輸入號碼之後，它會先聽網路上有沒有人用同一個號碼，沒有才寫進 `~/.bashrc`（原本設過的會換掉）。做完開一個新的終端機，`echo $ROS_DOMAIN_ID` 要印出你的號碼

**為什麼要設 `ROS_DOMAIN_ID`**：ROS 2 的程式會自動找到同一個網路上的其他 ROS 2 程式。VM 預設的網路模式（NAT）裡，同學之間其實互相看不到；但有幾週要切換成「橋接」模式，讓 VM 直接連上教室網路，例如連到別台電腦或網頁控制。到那時候，大家如果用同一個號碼，就可能控制到同學的機器人。所以從第一週起，每個人就用不同的號碼。

直接在電腦上裝 Ubuntu 的人、VM 用橋接的人、把 WSL 2 的網路改成 mirrored 的人，如果和同學連同一個網路（例如同一個 Wi-Fi 分享器），現在就會互相干擾，一定要設好。

號碼用點名單上的，不用學號末兩碼：選修課跨系跨年級，末兩碼很容易重複，而且末兩碼是 `00` 的話等於沒設（0 就是預設值）。

**出現「警告：… 有人在用」**：先核對號碼。打錯就重新輸入；沒打錯的話，可能是對方設錯，把畫面上的 IP 告訴老師，不要自己換一個號碼（會撞到點名單上的另一位同學）。**沒聽到不等於一定沒人用**：對方沒開 ROS 2、VM 用 NAT、或 Wi-Fi 擋掉 multicast 時都聽不到，所以號碼以點名單為準。想看現在有哪些號碼在用，加 `--list`（什麼都不會改）。

---

# Environment checklist (handed out in week 1; on your own laptop, done before week 2; on a classroom PC, done in class in week 2)

The course uses **ROS 2 Jazzy** on **Ubuntu 24.04**, always inside a virtual machine.

## A. Classroom PCs (Windows 11 + VMware Workstation)
1. **Getting the VM image**: two ways, in parallel.
   - **Download in advance (recommended)**: get [ros2vm-20261223b.zip](https://mega.nz/file/NZQBjBKR#yGqrmi0MKSQc6nppDUusRA_A4jaOkpSRNEwwBQaOHYk) (about 5 GB) from MEGA. **If you will use an Apple Silicon Mac (M-series) for the course, don't download it**: this image won't run there; go straight to B. If you have a laptop, download it there; if you use a classroom PC, download it at home to your own USB stick and copy it to the drive in item 2 in class. Don't wait for class day: a whole class downloading at once is slow, and free MEGA downloads have a transfer limit, so yours may pause partway and you have to wait before it continues.
   - **USB stick size**: the compressed image is about 5 GB, and about 13 GB once unpacked. Use at least 8 GB (enough for the compressed file); 16 GB is recommended.
   - **Format the USB stick as exFAT**: FAT32 can't hold files over 4 GB, so copying the VM image fails, and macOS can read NTFS but not write it. exFAT works for reading and writing on both Windows and Mac.
   - **Copy in class**: if you couldn't download it, copy it from the instructor's USB sticks in class.
   - **Check the download first**: the file is `ros2vm-20261223b.zip`, 5,021,582,791 bytes. Run the line below in Windows PowerShell (`cd` to the file's folder first); the `Hash` it prints must match the SHA256 below (upper or lower case doesn't matter). If it differs, the download is incomplete: download it again.
     ```powershell
     Get-FileHash .\ros2vm-20261223b.zip
     ```
     SHA256: `754b1708bf9ea97719dc827984257e844885a3c27ae6bb5adcdb5839e93c0647`
2. **Use a drive that isn't restored**: the classroom PCs have restore cards that wipe most drives on reboot. Always keep the VM on the drive the instructor names, which is not restored (explained in class). **Copy the compressed image to that drive first and extract it there**, then do item 3. Don't extract it on the USB stick (16 GB can't hold both the compressed file and the unpacked VM), and don't open the `.vmx` from inside the compressed file. On your own laptop, extract it to your own disk. You get a folder named `ros2vm`; "Extract All" in File Explorer may wrap it in another folder named after the compressed file. Keep homework in git or on a USB stick.
3. **Open the VM**: in VMware choose "Open a Virtual Machine", then **`ros2vm.vmx`** in the `ros2vm` folder. Several files there have similar names, so open it from VMware instead of clicking a file in the folder. If VMware asks on first boot whether the VM was moved or copied (`This virtual machine might have been moved or copied.`), **choose "I Copied It"**, so each VM gets its own network address and the class doesn't collide. If a message about `side channel mitigations` appears, the VM works but runs a little slower; just close the message. If a `Removable Devices` hint appears, it only says that USB and other devices can be connected to this VM; click `OK`. If VMware says `Intel VT-x is disabled` or `AMD-V is disabled`, the computer's virtualization feature is off and has to be turned on in the BIOS (UEFI) settings. Where to find it depends on the brand; ask the instructor if you are not sure.
4. **VM settings**: at least 4 GB RAM and 2 cores. In December 2026 this setup ran every example of the course on an x86 test VM, including Gazebo and Nav2 in weeks 12–14; the speed on the classroom PCs is checked in the first class.
5. **3D acceleration**: the image has it **off**; don't turn it on (the classroom PCs have no discrete GPU). It is checked once in the first class. If a program's window is black (for example RViz or Gazebo), run `export LIBGL_ALWAYS_SOFTWARE=1` in the terminal you start it from, then start it again (software rendering). It only applies to **that terminal**; if you always need it, add it as the last line of `~/.bashrc`. If the whole screen is black after boot, ask the instructor.
6. **Username and password**: announced in class.
7. **Course code**: already in the VM at `~/ros2_ws/src/ros_course`. Before each class, follow "Before each class: update the code" below. Don't edit your homework inside `ros_course`; make your own package under `~/ros2_ws/src/`, or `git pull` will conflict.

## B. Your own laptop

| Laptop | What to do |
|---|---|
| Windows (Intel/AMD) | Install VMware Workstation Pro (17 or newer, free for personal use; newer versions are named by year, e.g. 25H2). Register and log in to a Broadcom account first, then open the [download page](https://support.broadcom.com/group/ecx/productdownloads?subfamily=VMware%20Workstation%20Pro&freeDownloads=true). Then follow A |
| Mac (Apple Silicon) | The image in A won't run (different architecture); see "Mac (Apple Silicon)" below |
| Mac (Intel) | Install VMware Fusion 26H2 (macOS 15 Sequoia or later; the download page is in item 1 of "Mac (Apple Silicon)" below), then follow A (check the file with `shasum -a 256 <file>`; open the VM with "File → Open…" in the menu). This course hasn't been tested on an Intel Mac. VMware says Intel Macs are no longer supported from the next major release, so after installing 26H2, don't upgrade to the next major release |
| Ubuntu 24.04 already installed | Follow "Installing it yourself: get the code" below (run `setup_jazzy.sh` **without sudo**) |

**Keep at least 25 GB of disk free**, on Windows and Mac alike: in our tests the finished VM took about 13 GB, plus 4–5 GB for the download (the compressed image on Windows, the Ubuntu installer on a Mac), and the VM grows with use.

### Mac (Apple Silicon)
> Tested from scratch on 2026-12-22 and 23 with **VMware Fusion 26H2** (Mac mini M4 Pro, macOS 27.3, Ubuntu 24.04.5). Older Macs will be slower. There is no ready-made image for Macs, so install it yourself with the steps below.
1. **VM software**: everyone uses **VMware Fusion** (free for personal use, same workflow as the classroom VMware; the download needs a Broadcom account; pick the newest version, or 26H2 on an Intel Mac; we tested 26H2; on macOS 27 you need 26H2 or later, because older versions crash during installation when the Mac's primary language isn't English). It needs macOS 15 (Sequoia) or later; update first if yours is older. Don't use UTM, Parallels or other VM software: they haven't been tested for this course. **Fusion's download page is hard to find on the Broadcom site**: register and log in to a Broadcom account first, then open <https://support.broadcom.com/group/ecx/productdownloads?subfamily=VMware%20Fusion&freeDownloads=true> directly. You have to agree to the terms before downloading.
2. **OS image**: download the **ARM64 (arm64)** Ubuntu 24.04 image. The default download on ubuntu.com is x86 (amd64) and won't work. Get it from the official directory (about 4 GB): <https://cdimage.ubuntu.com/releases/noble/release/>. Pick the file ending in **`-desktop-arm64.iso`** with the highest version (for example `ubuntu-24.04.5-desktop-arm64.iso`), not the Raspberry Pi `.img.xz`. Check it against `SHA256SUMS` on the same page: run `shasum -a 256 <file>` in the Mac's Terminal (newer macOS also has `sha256sum <file>`) and compare with that file's line in `SHA256SUMS`.
3. **VM settings**: at least 4 GB RAM, 2 cores and 30 GB disk. **Fusion's default disk is only 20 GB, which is not enough**: on the last page of the new-VM assistant, don't click "Finish" yet; click "**Customize Settings**" and set the hard disk to 30 GB and the memory to 4 GB (the default is 6 GB; you can keep that if your Mac has plenty). "Accelerate 3D Graphics" is off by default; leave it off. When you're done (click "Apply" on the hard disk page if there is one), close the settings window and start the VM to install Ubuntu.
4. **If you installed the Server edition (no desktop)**: run `sudo apt-get -o DPkg::Lock::Timeout=600 install -y ubuntu-desktop-minimal` and reboot first, or the turtle window can't open.
5. **Copy and paste between the Mac and the VM**: it doesn't work right after installing. Run the two lines below in the VM's terminal; after the reboot it works, and the VM desktop follows the window size.
   ```bash
   sudo apt-get -o DPkg::Lock::Timeout=600 install -y open-vm-tools-desktop
   sudo reboot
   ```
   Until then, open this checklist in the VM's Firefox and copy the commands from there: <https://github.com/Waywrong/ros_course/blob/ros2/docs/environment-checklist.md>
6. Follow "Installing it yourself: get the code" below (run `setup_jazzy.sh` **without sudo**), then "Before each class: update the code" once, then the checks in C.
7. **Gazebo in weeks 12–14**: on an M4 Pro with 4 GB, 2 cores and 3D acceleration off, Gazebo works: about 0.9x real time in week 12 with the Gazebo window, and about 0.6x in week 14 with the Gazebo window, Nav2 and RViz all open, with the CPU fully loaded and about 1.3 GB of memory left. If it feels slow, add `gui:=false` when you start the course's simulation in these weeks, so the Gazebo window doesn't open (in week 14 this goes from about 0.6x to about 0.8x): `ros2 launch w12_gazebo avoid.launch.py gui:=false` in weeks 12 and 13, plus `avoid:=false` in week 14. TurtleBot3's own `turtlebot3_world.launch.py` has no such option and ignores it. In week 14 you can also use the lightweight simulator that doesn't need Gazebo (`sim:=loopback`), explained in class.

### Installing it yourself: get the code

If you don't use the instructor's VM image (Macs, or your own Ubuntu 24.04), get the course code first, then run the setup script:

```bash
sudo apt-get -o DPkg::Lock::Timeout=600 install -y git    # right after boot the system may be updating itself; this waits for it
git clone -b ros2 https://github.com/Waywrong/ros_course.git ~/ros2_ws/src/ros_course
bash ~/ros2_ws/src/ros_course/setup/setup_jazzy.sh      # no sudo; the script asks for your password when it needs it
```

**Don't upgrade to Ubuntu 26.04**: after a while the system may show "Ubuntu 26.04 LTS Upgrade Available" by itself; choose not to upgrade. ROS 2 Jazzy needs 24.04, and upgrading would break the course setup. The line below turns the offer off (normal software updates are fine):

```bash
sudo sed -i 's/^Prompt=.*/Prompt=never/' /etc/update-manager/release-upgrades
```

**An "internal error" window**: some programs (for example Nav2 in week 14) crash while closing after Ctrl-C, and Ubuntu may then show this window. It doesn't affect what you have already done; just close it.

When it finishes, **open a new terminal**, follow "Before each class: update the code" below once (this builds the course code for the first time), then do the checks in C. After that, update the code before each class.

## Before each class: update the code

```bash
cd ~/ros2_ws/src/ros_course
git branch --show-current     # must print ros2. If it prints main, the clone missed -b ros2 (that's the old ROS 1 version): run git switch ros2
git pull
cd ~/ros2_ws && colcon build --symlink-install
```

After building, **open a new terminal** so the new week's packages are found; otherwise `ros2 run` says `Package not found`.

**If `git pull` fails** (for example, you edited files inside `ros_course`): copy anything you want to keep to another folder, then run the two lines below to switch to the instructor's latest version. **This discards all your changes inside `ros_course`.**

```bash
cd ~/ros2_ws/src/ros_course
git fetch origin && git reset --hard origin/ros2
```

## C. Checks after booting (all must pass; the two turtle checks can wait until the week 3 class)
- [ ] `ros2 --help` prints help
- [ ] `ros2 pkg prefix w04_pubsub` prints a path (the course code is built). If it says `Package not found`, follow "Before each class: update the code" above once, then open a new terminal
- [ ] `ros2 run turtlesim turtlesim_node` opens the turtle window
- [ ] In a second terminal, `ros2 run turtlesim turtle_teleop_key` moves the turtle with the arrow keys
- [ ] Set `ROS_DOMAIN_ID` to **your number on the class list** (1–99, unique per student, told to you at roll call). Follow "Before each class: update the code" above once, then run:
  ```bash
  python3 ~/ros2_ws/src/ros_course/setup/set_domain_id.py
  ```
  Type your number (the prompts are in Chinese). The script first listens for anyone on the network using the same number, and only writes it to `~/.bashrc` if it hears nobody (an older setting is replaced); 「完成」 means it is done. Then open a new terminal: `echo $ROS_DOMAIN_ID` must print your number

**Why `ROS_DOMAIN_ID`**: ROS 2 programs find other ROS 2 programs on the same network automatically. In the VM's default network mode (NAT), classmates can't actually see each other. But in some weeks the VM is switched to "bridged" mode so it joins the classroom network directly (for example, to reach another computer or for web control). Then a shared number could let you drive a classmate's robot, so everyone uses a different number from week 1.

If Ubuntu runs directly on your computer, your VM is bridged, or you switched WSL 2 to mirrored networking, and you share a network with classmates (for example one Wi-Fi access point), you can already disturb each other, so set it now.

Use the class-list number, not the last two digits of your student ID: in a cross-department elective those collide easily, and `00` would mean "not set" (0 is the default).

**If it says 「警告：… 有人在用」 (warning: someone is using this number)**: check the number first. If you mistyped it, type the right one. If it is right, the other person may have set theirs wrong: tell the instructor the IP shown, and don't pick another number yourself (it belongs to someone else on the list). **Hearing nobody doesn't prove the number is free**: it can't hear a computer with no ROS 2 running, it can't hear out of a NAT VM, and some Wi-Fi blocks multicast, so the class list decides. Add `--list` to see which numbers are in use now (it changes nothing).
