"""W12：開 Gazebo（TurtleBot3 和 turtlebot3_world 場地）和 obstacle_avoider，一次開好。

用法：ros2 launch w12_gazebo avoid.launch.py
     ros2 launch w12_gazebo avoid.launch.py stop_distance:=0.3
     ros2 launch w12_gazebo avoid.launch.py gui:=false rviz:=true   # 不開 Gazebo 視窗，改用 RViz 看
     ros2 launch w12_gazebo avoid.launch.py avoid:=false            # 只開模擬，自己用鍵盤開
內容照 turtlebot3_gazebo 的 turtlebot3_world.launch.py，多了 gui、rviz、avoid 三個開關（W09 的條件）。
ROS 1 沒有直接對應的檔案。
"""
import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import AppendEnvironmentVariable, DeclareLaunchArgument, IncludeLaunchDescription
from launch.conditions import IfCondition
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node


def generate_launch_description():
    # turtlebot3_gazebo 的 launch 檔用環境變數 TURTLEBOT3_MODEL 決定開哪一台（setup_jazzy.sh 設成 burger）
    os.environ.setdefault('TURTLEBOT3_MODEL', 'burger')
    tb3 = get_package_share_directory('turtlebot3_gazebo')
    here = get_package_share_directory('w12_gazebo')
    gz_sim = os.path.join(get_package_share_directory('ros_gz_sim'), 'launch', 'gz_sim.launch.py')
    world = os.path.join(tb3, 'worlds', 'turtlebot3_world.world')

    def include(path, **args):
        return IncludeLaunchDescription(PythonLaunchDescriptionSource(path), launch_arguments=args.items())

    return LaunchDescription([
        DeclareLaunchArgument('gui', default_value='true', description='開 Gazebo 視窗'),
        DeclareLaunchArgument('rviz', default_value='false', description='開 RViz'),
        DeclareLaunchArgument('avoid', default_value='true', description='開 obstacle_avoider'),
        DeclareLaunchArgument('stop_distance', default_value='0.5', description='前方多近就轉彎（公尺）'),
        # Gazebo 找得到 TurtleBot3 的模型
        AppendEnvironmentVariable('GZ_SIM_RESOURCE_PATH', os.path.join(tb3, 'models')),
        # 模擬本體（server）：-r 一開就開始跑，-s 只開 server。關掉它，整個 launch 跟著結束
        include(gz_sim, gz_args=f'-r -s -v2 {world}', on_exit_shutdown='true'),
        # Gazebo 視窗（client）：-g 只開視窗。關掉視窗，整個 launch 也會結束
        IncludeLaunchDescription(PythonLaunchDescriptionSource(gz_sim),
                                 launch_arguments={'gz_args': '-g -v2', 'on_exit_shutdown': 'true'}.items(),
                                 condition=IfCondition(LaunchConfiguration('gui'))),
        # 把機器人放進場地、開 Gazebo ↔ ROS 的 bridge
        include(os.path.join(tb3, 'launch', 'spawn_turtlebot3.launch.py'), x_pose='-2.0', y_pose='-0.5'),
        # robot_state_publisher：照 URDF 發布機器人各部位的 TF（W10）
        include(os.path.join(tb3, 'launch', 'robot_state_publisher.launch.py'), use_sim_time='true'),
        # RViz：機器人和雷射量到的點（rviz/avoid.rviz：Fixed Frame 是 odom，畫面跟著機器人走）
        Node(package='rviz2', executable='rviz2', arguments=['-d', os.path.join(here, 'rviz', 'avoid.rviz')],
             parameters=[{'use_sim_time': True}], condition=IfCondition(LaunchConfiguration('rviz'))),
        Node(package='w12_gazebo', executable='obstacle_avoider', output='screen',
             # 這個 node 不用 use_sim_time：模擬停了，它的 timer 照樣會走，才能發現收不到雷射
             parameters=[{'stop_distance': LaunchConfiguration('stop_distance')}],
             condition=IfCondition(LaunchConfiguration('avoid'))),
    ])
