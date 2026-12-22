"""W14：Nav2 導航，一次開好 Nav2 和 RViz（輕量模擬時連模擬器一起開）。

用法：
  Gazebo：先在另一個終端機開 W12 的模擬（ros2 launch w12_gazebo avoid.launch.py avoid:=false），再
     ros2 launch w14_nav2 nav.launch.py
  輕量模擬（不開 Gazebo，給跑不動 Gazebo 的電腦）：
     ros2 launch w14_nav2 nav.launch.py sim:=loopback
  換地圖（例如作業 5 存的）：
     ros2 launch w14_nav2 nav.launch.py map:=$HOME/maps/b11012345.yaml
  RViz 加上 Nav2 面板（看狀態、取消目標、走好幾個點）：
     ros2 launch w14_nav2 nav.launch.py nav2_panel:=true
開好之後，在 RViz 用「2D Pose Estimate」告訴它機器人在哪裡，再用「2D Goal Pose」下目標。
Gazebo 那條和 TurtleBot3 官方的 navigation2.launch.py 開的東西一樣（Nav2 的 bringup_launch.py＋RViz，參數 burger.yaml），
差在三個地方：地圖預設是課程的地圖、改了官方參數裡的兩個數字（見下面的註解）、RViz 用課程自己的設定。
ROS 1 對應的是 turtlebot3_navigation 的 turtlebot3_navigation.launch（AMCL＋move_base）。
"""
import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, GroupAction, IncludeLaunchDescription
from launch.conditions import IfCondition
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch.substitutions import EqualsSubstitution, IfElseSubstitution, LaunchConfiguration, PathJoinSubstitution
from launch_ros.actions import Node
from nav2_common.launch import RewrittenYaml


def generate_launch_description():
    # turtlebot3_navigation2 用環境變數 TURTLEBOT3_MODEL 選參數檔（setup_jazzy.sh 設成 burger）
    os.environ.setdefault('TURTLEBOT3_MODEL', 'burger')
    here = get_package_share_directory('w14_nav2')
    tb3_nav = get_package_share_directory('turtlebot3_navigation2')
    # 官方的參數檔 burger.yaml（burger 的大小、速度；/cmd_vel 是 TwistStamped），只改兩個數字：
    # 1. 防撞監視（collision_monitor）規定雷射超過 0.2 秒沒更新就算過期、把機器人停下來，
    #    但模擬的 burger 雷射剛好每 0.2 秒一筆（W12），幾乎隨時都「剛好過期」，機器人會走走停停。放寬成 1 秒
    # 2. 全域 costmap 啟動時要等「機器人在地圖上的位置」，預設只等 60 秒：開好 Nav2 超過 1 分鐘才設
    #    初始位置的話，Nav2 就放棄啟動（Aborting bringup），只能整個重開。改成等一天
    params = RewrittenYaml(
        source_file=os.path.join(tb3_nav, 'param', 'burger.yaml'),
        param_rewrites={
            'collision_monitor.ros__parameters.scan.source_timeout': '1.0',
            'global_costmap.global_costmap.ros__parameters.initial_transform_timeout': '86400.0',
        },
        convert_types=True)
    # RViz 用課程自己的設定。官方的那份有兩個問題：視窗開在 x = 2630，小桌面看不到；
    # 裡面的 Nav2 面板讓 RViz 在按 Ctrl-C 時當掉。要看 Nav2 面板就加 nav2_panel:=true（只放 Navigation 2 一個）
    rviz_config = PathJoinSubstitution([here, 'rviz', IfElseSubstitution(
        LaunchConfiguration('nav2_panel'), 'nav_panel.rviz', 'nav.rviz')])
    nav2_launch = os.path.join(get_package_share_directory('nav2_bringup'), 'launch')
    tb3_gazebo_launch = os.path.join(get_package_share_directory('turtlebot3_gazebo'), 'launch')
    the_map = LaunchConfiguration('map')

    def include(path, **args):
        return IncludeLaunchDescription(PythonLaunchDescriptionSource(path), launch_arguments=args.items())

    sim = LaunchConfiguration('sim')
    gazebo = GroupAction(condition=IfCondition(EqualsSubstitution(sim, 'gazebo')), actions=[
        # 地圖、AMCL（用雷射定位）、規劃、控制：全部交給 Nav2 自己的 launch
        include(os.path.join(nav2_launch, 'bringup_launch.py'), map=the_map, use_sim_time='true',
                params_file=params),
    ])

    loopback = GroupAction(condition=IfCondition(EqualsSubstitution(sim, 'loopback')), actions=[
        # 機器人的 URDF → TF（W10）；Gazebo 版由 W12 的 launch 開
        include(os.path.join(tb3_gazebo_launch, 'robot_state_publisher.launch.py'), use_sim_time='true'),
        # 地圖（W13 存的 yaml＋pgm）
        Node(package='nav2_map_server', executable='map_server', name='map_server', output='screen',
             parameters=[{'yaml_filename': the_map, 'use_sim_time': True}]),
        Node(package='nav2_lifecycle_manager', executable='lifecycle_manager', name='lifecycle_manager_map',
             output='screen', parameters=[{'autostart': True, 'node_names': ['map_server'], 'use_sim_time': True}]),
        # 輕量模擬器：照 /cmd_vel 直接移動機器人，從地圖算出假的雷射，自己發 map → odom（不用 AMCL）
        Node(package='nav2_loopback_sim', executable='loopback_simulator', name='loopback_simulator',
             output='screen', parameters=[{
                 'enable_stamped_cmd_vel': True,       # 和 burger.yaml 一樣用 TwistStamped
                 'scan_range_min': 0.12, 'scan_range_max': 3.5,   # 和 burger 的雷射一樣（W12）
             }]),
        # 規劃、控制：和 Gazebo 版同一個 bringup_launch.py，只是不開定位（use_localization:=False，沒有 AMCL）
        include(os.path.join(nav2_launch, 'bringup_launch.py'), params_file=params, use_sim_time='true',
                use_localization='False', map=the_map),
    ])

    return LaunchDescription([
        DeclareLaunchArgument('sim', default_value='gazebo', description='gazebo 或 loopback'),
        DeclareLaunchArgument('map', default_value=os.path.join(here, 'maps', 'tb3_world.yaml'),
                              description='地圖的 yaml（W13 用 map_saver_cli 存的）'),
        DeclareLaunchArgument('nav2_panel', default_value='false', description='RViz 要不要開 Nav2 面板'),
        gazebo,
        loopback,
        # RViz：兩種模擬都一樣
        Node(package='rviz2', executable='rviz2', arguments=['-d', rviz_config],
             parameters=[{'use_sim_time': True}], output='screen'),
    ])
