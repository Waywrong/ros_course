<!-- 自動產生，不要手動編輯 -->
# 主題索引

忘了某個觀念在哪一份講義，從這裡找。`W06 p.5` 是 W06 講義 PDF 的第 5 頁；範例程式在這個 repo 的 `src/` 底下。

講義 PDF 會照課程進度放進這個 repo，上課前 `git pull` 就會拿到。

## 每週講義

| 週 | 講義檔名 | 內容 | 作業 |
|---|---|---|---|
| W01 | `W01_course_intro` | 課程介紹、日期與評分、環境檢查表 |  |
| W02 | `W02_vm_linux_basics` | 匯入 VM、終端機、檔案指令、權限 chmod、sudo apt、nano |  |
| W03 | `W03_turtlesim_ros2_cli` | node 和 topic 的概念、turtlesim、ros2 指令、rqt_graph |  |
| W04 | `W04_publisher_subscriber` | 建 package、colcon build、publisher、subscriber、C++ 對照 | 作業 1 |
| W05 | `W05_node_remap_multihost` | 一般程式改成 node、topic 改名（remapping）、ROS_DOMAIN_ID |  |
| W06 | `W06_service` | service、srv 檔、server、client、ros2 service call | 作業 2 |
| W07 | `W07_parameter` | parameter、ros2 param、YAML 檔、宣告參數 |  |
| W08 | `W08_action` | action、goal、feedback、result、取消 | 作業 3 |
| W09 | `W09_launch_rosbag` | launch 檔、launch 參數、ros2 bag 錄和播 | 作業 4 |
| W10 | `W10_tf_urdf_rviz` | 座標轉換 TF2、tf2_echo、機器人模型 URDF、RViz |  |
| W12 | `W12_gazebo_turtlebot3` | Gazebo 模擬、TurtleBot3、雷射 /scan、避障 |  |
| W13 | `W13_slam` | SLAM 建地圖、slam_toolbox、存地圖、use_sim_time | 作業 5 |
| W14 | `W14_nav2` | Nav2 導航、初始位置、用程式下目標 |  |
| W15 | `W15_web_rosbridge` | 網頁、rosbridge、roslibjs | 作業 6 |
| W16 | `W16_opencv` | OpenCV、cv_bridge、影像 topic、滑鼠事件 |  |
| W17 | `W17_review` | 全學期重點、常見錯誤、service 練習、考試規則 |  |

## Linux 與每週準備

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| 每週上課前更新程式碼 | W02 p.9 |  |
| 檔案和資料夾：cd、ls、cp、mv、rm | W02 p.15～17 |  |
| 看檔案內容、萬用字元 *、Tab 補完 | W02 p.18、19 |  |
| Permission denied、chmod | W02 p.21 |  |
| 停掉程式：Ctrl-C、kill | W02 p.22 |  |
| 安裝軟體：sudo apt | W02 p.23 |  |
| 在終端機改檔案：nano、vim | W02 p.24 |  |

## node 與 topic

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| node、topic、message 是什麼 | W03 p.5；W04 p.10 |  |
| topic、service、action 怎麼選 | W03 p.7；W06 p.21 |  |
| 看有哪些 node、topic | W03 p.12、13；W04 p.18 |  |
| 看、送 topic 的資料：echo、pub | W03 p.15、16 |  |
| message 的格式：interface show | W03 p.14 |  |
| rqt_graph：畫出關係圖 | W03 p.19；W04 p.19 |  |
| 常用的 ros2 指令整理 | W03 p.17；W17 p.6 |  |
| topic 改名（remapping） | W05 p.9～11 | [`src/w05_node`](../src/w05_node) |
| 多台電腦通訊、ROS_DOMAIN_ID、NAT | W02 p.10；W05 p.14～18、20 |  |

## 寫自己的 node

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| 建 package、setup.py | W04 p.7、8、14；W17 p.7 |  |
| 建置：colcon build、source | W04 p.16 |  |
| 寫 publisher | W04 p.11、12 | [`src/w04_pubsub`](../src/w04_pubsub) |
| 寫 subscriber | W04 p.13 | [`src/w04_pubsub`](../src/w04_pubsub) |
| C++ 版的 publisher、subscriber | W04 p.22～24 | [`src/w04_pubsub_cpp`](../src/w04_pubsub_cpp) |
| 一般程式改成 node | W05 p.6、7 | [`src/w05_node`](../src/w05_node) |

## service 與 parameter

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| service 是什麼，和 topic 差在哪 | W06 p.6 |  |
| 用指令呼叫：ros2 service call | W06 p.8、17；W17 p.10 |  |
| srv 檔怎麼寫、放在哪 | W06 p.11、12 | [`src/course_interfaces`](../src/course_interfaces) |
| 寫 server | W06 p.14；W17 p.8 | [`src/w06_service`](../src/w06_service) |
| 寫 client | W06 p.15；W17 p.9 | [`src/w06_service`](../src/w06_service) |
| client 一直等（service、action） | W06 p.19、20；W08 p.24 |  |
| 看、改參數：ros2 param | W07 p.6～8 |  |
| 參數的 YAML 檔 | W07 p.9～11 |  |
| 自己的 node 宣告參數 | W07 p.13、16 | [`src/w07_parameter`](../src/w07_parameter) |
| 用 launch 檔讀參數檔 | W07 p.18、19 | [`src/w07_parameter`](../src/w07_parameter) |
| YAML 檔沒生效、一開就 Aborted | W07 p.20、22、23 |  |
| service 加參數（練習） | W17 p.19 |  |

## action、launch、rosbag

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| action 是什麼 | W08 p.6、23 |  |
| 用指令送 goal | W08 p.8；W14 p.18 |  |
| .action 檔 | W08 p.10 | [`src/course_interfaces`](../src/course_interfaces) |
| 寫 action server | W08 p.12、13 | [`src/w08_action`](../src/w08_action) |
| 寫 action client | W08 p.14、15 | [`src/w08_action`](../src/w08_action) |
| 取消 action | W08 p.13、22；W14 p.23 |  |
| 寫 launch 檔 | W09 p.6、9 | [`src/w09_launch`](../src/w09_launch) |
| launch 參數 | W09 p.11、12 | [`src/w09_launch`](../src/w09_launch) |
| launch 的條件、include | W09 p.14～16 | [`src/w09_launch`](../src/w09_launch) |
| launch 檔 was not found | W09 p.23 |  |
| 錄 bag、看內容、播放 | W09 p.18～20 |  |
| bag 的時間：--clock、use_sim_time | W13 p.10 |  |
| bag 的常見錯誤 | W09 p.24 |  |

## 座標、模型、模擬

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| 為什麼要換算座標 | W10 p.6 |  |
| 發 TF：固定的、會動的 | W10 p.7、9 | [`src/w10_tf`](../src/w10_tf) |
| 查 TF：listener、tf2_echo | W10 p.10、11、13、24 | [`src/w10_tf`](../src/w10_tf) |
| 整棵 TF 樹 | W10 p.18；W12 p.18；W13 p.18；W14 p.15 |  |
| URDF：link、joint | W10 p.15～17 | [`src/w10_tf`](../src/w10_tf) |
| RViz 怎麼看 | W10 p.21；W12 p.19 |  |
| RViz 一片白、Fixed Frame | W10 p.23 |  |
| 開 Gazebo；跑不動的時候 | W12 p.7、8；W14 p.25 |  |
| 開車：/cmd_vel 的型別、停不下來 | W12 p.10、13、14 |  |
| 雷射 /scan | W12 p.16、17 |  |
| 寫避障 | W12 p.21～25 | [`src/w12_gazebo`](../src/w12_gazebo) |

## 建地圖、導航

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| SLAM 是什麼；地圖的格式 | W13 p.6、7 |  |
| 播 bag 建地圖 | W13 p.12～14 | [`src/w13_slam`](../src/w13_slam) |
| 存地圖：pgm、yaml | W13 p.21、22 |  |
| 晚開也收得到：transient local | W13 p.19 |  |
| 在 Gazebo 上即時建圖、自己錄 bag | W13 p.24、25 | [`src/w13_slam`](../src/w13_slam) |
| 同一個 bag 再播，地圖不會變 | W13 p.26 |  |
| Nav2 是什麼、costmap | W14 p.6、7 |  |
| 開 Nav2、初始位置、下目標 | W14 p.9、12、13 | [`src/w14_nav2`](../src/w14_nav2) |
| RViz 的 Nav2 面板 | W14 p.14 | [`src/w14_nav2`](../src/w14_nav2) |
| 用程式送導航目標 | W14 p.17、19、20 | [`src/w14_nav2`](../src/w14_nav2) |
| 換成自己的地圖 | W14 p.27 | [`src/w14_nav2`](../src/w14_nav2) |

## 網頁、影像

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| rosbridge、網頁連不上 | W15 p.6、7、11 | [`src/w15_web`](../src/w15_web) |
| 網頁 publish、subscribe、service | W15 p.15、18、19 | [`src/w15_web`](../src/w15_web) |
| 網頁怎麼連線；按鈕沒反應 | W15 p.14、20 | [`src/w15_web`](../src/w15_web) |
| 影像 topic、rqt_image_view | W16 p.9～11 |  |
| cv_bridge：收影像、處理、送出 | W16 p.13 | [`src/w16_opencv`](../src/w16_opencv) |
| OpenCV 畫圖、座標換像素 | W16 p.7、17、18 | [`src/w16_opencv`](../src/w16_opencv) |
| OpenCV 視窗的按鈕、滑鼠事件 | W16 p.19、20 | [`src/w16_opencv`](../src/w16_opencv) |

## 作業、常見問題

| 想複習 | 講義 | 範例程式 |
|---|---|---|
| 作業 1：publisher／subscriber | W04 p.25 |  |
| 作業 2：乘法 service | W06 p.23、24 |  |
| 作業 3：平方數列 action | W08 p.25、26 |  |
| 作業 4：launch 畫正方形、rosbag | W09 p.26、27 |  |
| 作業 5：用 bag 建地圖 | W13 p.28、29 |  |
| 作業 6：網頁遙控 turtlesim | W15 p.21、22 |  |
| 常見問題（W02～W06） | W02 p.27；W03 p.22；W04 p.20；W05 p.20；W06 p.22 |  |
| 常見錯誤（W07～W10） | W07 p.22、23；W08 p.24；W09 p.23、24；W10 p.23、24 |  |
| 常見問題（W12～W17） | W12 p.29；W13 p.27；W14 p.28；W15 p.23；W16 p.22；W17 p.11、12 |  |
| 期末上機考的規則、考前準備 | W17 p.14、15 |  |
