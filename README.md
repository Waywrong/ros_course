# 無人載具技術與應用：ROS 2 Jazzy 課程範例（`ros2` 分支）

2027 Spring 起，課程改用 **ROS 2 Jazzy**（Ubuntu 24.04）。這個分支是上課用的範例程式、安裝腳本和學生文件；主線用 Python（rclpy），W04 另附一組 C++ 對照。

**ROS 1（Noetic／catkin）的舊版**在這個 repo 的 `main` 分支，兩個分支沒有共同的歷史。

## 取得與更新

課程 VM 映像裡已經放好了。自己安裝的人（Mac、自己裝好的 Ubuntu 24.04），請照 [環境檢查表](docs/environment-checklist.md) 的「自己安裝的人：取得程式碼」做：

```bash
sudo apt-get -o DPkg::Lock::Timeout=600 install -y git    # Ubuntu 24.04 桌面版預設沒有 git
git clone -b ros2 https://github.com/Waywrong/ros_course.git ~/ros2_ws/src/ros_course
bash ~/ros2_ws/src/ros_course/setup/setup_jazzy.sh      # 不要加 sudo
```

每週上課前：

```bash
cd ~/ros2_ws/src/ros_course
git branch --show-current     # 要印出 ros2；印出 main 的話先執行 git switch ros2
git pull
cd ~/ros2_ws && colcon build --symlink-install
```

建置完開一個新的終端機。自己的作業不要改在 `ros_course` 裡，請在 `~/ros2_ws/src/` 底下另開套件，否則 `git pull` 會衝突。`git pull` 失敗時的救法見環境檢查表。

## 內容

| 資料夾 | 週次 | 內容 | 對照 ROS 1 版（`main` 分支） |
|---|---|---|---|
| `src/course_interfaces` | W06、W08 | 自訂的 service／action 定義 | `ros_tutorials_service`、`ros_tutorials_action` 的 srv／action |
| `src/w04_pubsub` | W04（2/16） | talker／listener（Python） | `my_work01` |
| `src/w04_pubsub_cpp` | W04（2/16） | talker／listener（C++ 對照） | `my_work01` |
| `src/w05_node` | W05（2/23） | 一般程式改成 ROS node；訂閱 `cmd` 的 `cmd_listener`（topic 改名 remapping） | `my_work03`、`my_work02` |
| `src/w06_service` | W06（3/2） | 加法 service | `ros_tutorials_service` |
| `src/w07_parameter` | W07（3/9） | 參數、YAML、launch | `my_work04` |
| `src/w08_action` | W08（3/16） | 費氏數列 action（feedback、可取消）；turtlesim 轉向 client | `ros_tutorials_action` |
| `src/w09_launch` | W09（3/23） | 一次啟動多個 node；launch 的條件與 include；rosbag 練習 | `my_work01/launch`、`my_work04/launch` |
| `src/w10_tf` | W10（3/30） | TF2：兩隻烏龜（broadcaster、listener）；URDF：兩輪機器人、robot_state_publisher、RViz | — |
| `src/w12_gazebo` | W12（4/13） | Gazebo＋TurtleBot3：前方有東西就轉彎的避障 node（`/scan` → `/cmd_vel`）、模擬＋避障一次開好的 launch | — |
| `src/w13_slam` | W13（4/20） | SLAM（slam_toolbox）：播課程錄好的 bag（`bag/tb3_world`，Gazebo 的 turtlebot3_world 繞兩圈）建地圖、slam_toolbox＋RViz 一次開好的 launch、讀 `/map` 印出地圖大小與探索比例的 node（transient local） | 作業 5 |
| `src/w14_nav2` | W14（4/27） | Nav2 導航：課程的地圖（`maps/tb3_world`）、Nav2＋RViz 一次開好的 launch（接 Gazebo，或 `sim:=loopback` 不開 Gazebo 的輕量模擬；`map:=` 換地圖）、用 action 送導航目標的 node（`navigate_to_pose`，Ctrl-C 會取消） | — |
| `src/w15_web` | W15（5/4） | 網頁控制機器人：rosbridge＋turtlesim 一次開好的 launch、用 roslibjs（`www/roslib.min.js`，1.4.1）寫的網頁：連線狀態、按鈕送速度、即時顯示烏龜位置、呼叫 `/spawn`；瀏覽器直接打開 `www/index.html` | 作業 6 |
| `src/w16_opencv` | W16（5/11） | 影像處理（OpenCV）：收 `cam2image` 的影像、用 Canny 找邊緣再送出去（`cv_bridge`，`edge_detector`）；用 OpenCV 畫烏龜走過的路（`turtle_trajectory`，開視窗也送影像）；OpenCV 視窗上的按鈕遙控烏龜（`button_teleop`，滑鼠事件） | — |
| `setup/setup_jazzy.sh` | W02（1/19） | 在 Ubuntu 24.04 上安裝課程環境 | — |
| `setup/set_domain_id.py` | W02（1/19）、W05 | 設定 `ROS_DOMAIN_ID`：先聽同一個網路上有沒有人用同一個號碼，沒有才寫進 `~/.bashrc`；`--list` 列出現在有哪些號碼在用 | — |
| `docs/environment-checklist.md` | W01（1/12） | 環境檢查表 | — |
| `docs/slides/` | W00～W04 | 講義 PDF，每週上課前放進來；`W00_topic_index.pdf` 是整學期的主題索引 | — |
| `docs/`（其他檔案） | W01 起 | 動畫講義網站，見下方 | — |

週次和日期照 115 學年度行事曆：星期二第 5～7 節上課，1/12 開學；2/2、2/9 春節、4/6 兒童節補假停課，所以沒有 W11；5/25 期末上機考。完整的週次表在 W01 講義。

**忘了某個觀念在哪一週？** 看[主題索引](docs/topic-index.md)：想複習的觀念、在哪一份講義第幾頁、對應的範例程式。

## 動畫講義

**https://waywrong.github.io/ros_course/** ：用動畫說明每週的觀念，有小測驗和練習。目前有 W01、W03～W10 和 W12～W16 的十八章：「ROS 是什麼：不用從零做機器人」（W01），「ROS 1 到 ROS 2：為什麼要重做」（W03），「訊息怎麼從 talker 到 listener」、「從 colcon build 到 ros2 run」（W04），「一般程式怎麼變成 node」、「兩台電腦怎麼找到彼此」（W05），「service：一問一答」（W06），「parameter：每個 node 自己的設定」（W07），「action：會回報進度、可以取消的工作」（W08），「launch：一次開好幾個 node」、「rosbag：把訊息錄下來再播」（W09），「TF2：同一個點，換個角度看」、「URDF：給機器人的組裝說明書」（W10），「Gazebo 避障：只看數字開車」（W12），「SLAM：一邊走，一邊畫地圖」（W13），「Nav2：點一下，自己走過去」（W14），「rosbridge：網頁怎麼和 ROS 說話」（W15），「影像：程式怎麼看一張圖」（W16）。旁白是中文；按 C（手機上按播放列的 CC 鈕）依序切換「關 → 中文 → 英文」字幕，選英文時題目也是英文。用手機看請把手機轉成橫向：iPhone 的 Safari 不支援全螢幕。網頁的原始檔在這個分支的 `docs/`。

## 授權

- **程式碼**（`src/`、`setup/`）：MIT，見 [`LICENSE`](LICENSE)；W14 的 RViz 設定和 W15 的 roslibjs 例外，見 [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)。
- **講義、文件與課程網頁**：CC BY-NC-SA 4.0，見 [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)。
- **動畫講義的播放程式**：`docs/lib/` 裡的 `engine.*`、`contents.*`、`units.*`、`volume.*`、`math.js` 改自開源專案 Papermorph（加了繁體中文介面和字幕語言切換），MIT，見 [`docs/lib/LICENSE-papermorph`](docs/lib/LICENSE-papermorph)。其餘網頁檔（包括畫角色和場景的 `robots.js`、`rooms.js`、`screens.js`、`workshop.js`）是課程網頁，照上一條。

---

# Unmanned Vehicle Technology and Applications: ROS 2 Jazzy course examples (`ros2` branch)

From 2027 Spring the course uses **ROS 2 Jazzy** on Ubuntu 24.04. This branch holds the in-class examples, the setup script and student docs. Python (rclpy) is the main line, plus a C++ talker/listener in W04 for comparison.

**The ROS 1 (Noetic/catkin) version** is on this repo's `main` branch. The two branches share no history.

## Getting and updating the code

The course VM image already has it. If you install it yourself (Mac, or your own Ubuntu 24.04), follow "Installing it yourself: get the code" in the [environment checklist](docs/environment-checklist.md):

```bash
sudo apt-get -o DPkg::Lock::Timeout=600 install -y git    # Ubuntu 24.04 desktop has no git by default
git clone -b ros2 https://github.com/Waywrong/ros_course.git ~/ros2_ws/src/ros_course
bash ~/ros2_ws/src/ros_course/setup/setup_jazzy.sh      # no sudo
```

Before each class:

```bash
cd ~/ros2_ws/src/ros_course
git branch --show-current     # must print ros2; if it prints main, run git switch ros2
git pull
cd ~/ros2_ws && colcon build --symlink-install
```

Open a new terminal after building. Keep your homework out of `ros_course`: make your own package under `~/ros2_ws/src/`, or `git pull` will conflict. If `git pull` fails, see the environment checklist.

## Contents

The table above lists each folder, its week and class date, what it covers and its ROS 1 counterpart on the `main` branch. Dates follow the 2026-27 school calendar: class on Tuesdays, periods 5–7, from 1/12; no class on 2/2, 2/9 (Lunar New Year) or 4/6 (holiday), so there is no W11; the on-machine final is on 5/25. The full schedule is in the W01 slides. The slides are PDFs in [`docs/slides/`](docs/slides), added before each class. The [topic index](docs/topic-index.md) (in Chinese) lists which deck and page covers each idea.

## Animated lessons

**https://waywrong.github.io/ros_course/**: each week's ideas as short animations, with quick checks and practice. So far, eighteen chapters for W01, W03–W10 and W12–W16: what ROS is, and why nobody has to build a robot from scratch (W01); why ROS 2 was built next to ROS 1 (W03); how a message gets from talker to listener, and from colcon build to ros2 run (W04); how a plain program becomes a node, and how two computers find each other (W05); service: ask and answer (W06); parameter: each node's own settings (W07); action: jobs that report progress and can be cancelled (W08); launch: start several nodes at once, and rosbag: record messages and play them back (W09); TF2: one point, seen from different places, and URDF: an assembly sheet for a robot (W10); avoiding obstacles in Gazebo: driving by numbers alone (W12); SLAM: drive along and draw the map (W13); Nav2: click, and it drives there by itself (W14); rosbridge: how a web page talks to ROS (W15); and images: how a program sees a picture (W16). The narration is in Chinese; press C (on a phone, the CC button in the player bar) to cycle the captions off → Chinese → English; with English, the questions are in English too. On a phone, turn it sideways: Safari on iPhone has no full screen. The site's files are in `docs/` on this branch.

## License

- **Code** (`src/`, `setup/`): MIT, see [`LICENSE`](LICENSE), except W14's RViz configs and W15's roslibjs; see [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Slides, docs and the course web pages**: CC BY-NC-SA 4.0, see [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **The animated lessons' player**: `engine.*`, `contents.*`, `units.*`, `volume.*` and `math.js` in `docs/lib/` are adapted from the open-source Papermorph project (with a Traditional Chinese interface and caption languages added), MIT, see [`docs/lib/LICENSE-papermorph`](docs/lib/LICENSE-papermorph). The other web files (including `robots.js`, `rooms.js`, `screens.js` and `workshop.js`, which draw the characters and scenes) are course web pages, under the previous item.
