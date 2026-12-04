"""W13：開 slam_toolbox（一邊收雷射、一邊畫地圖）和 RViz，一次開好。

用法：ros2 launch w13_slam slam.launch.py                # 再開一個終端機播 bag：ros2 bag play <bag> --clock
     ros2 launch w13_slam slam.launch.py rviz:=false    # 不開 RViz
同一個 launch 也能接 Gazebo（W12 的 avoid.launch.py）：兩邊都用模擬的時間（use_sim_time）。
ROS 1 對應的是 turtlebot3_slam 的 turtlebot3_gmapping.launch。
"""
import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, IncludeLaunchDescription
from launch.conditions import IfCondition
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node


def generate_launch_description():
    here = get_package_share_directory('w13_slam')
    slam = os.path.join(get_package_share_directory('slam_toolbox'), 'launch', 'online_async_launch.py')
    return LaunchDescription([
        DeclareLaunchArgument('rviz', default_value='true', description='開 RViz'),
        # slam_toolbox 官方的 launch 檔：參數用套件附的 mapper_params_online_async.yaml，
        # use_sim_time 預設就是 true（時間跟著 /clock 走：bag 加 --clock，或 Gazebo）
        IncludeLaunchDescription(PythonLaunchDescriptionSource(slam),
                                 launch_arguments={'use_sim_time': 'true'}.items()),
        # RViz：地圖、雷射、map／odom／base_footprint 三個座標系（rviz/slam.rviz：Fixed Frame 是 map，從上往下看）。
        # 也用模擬的時間，和 slam_toolbox 一致
        Node(package='rviz2', executable='rviz2', arguments=['-d', os.path.join(here, 'rviz', 'slam.rviz')],
             parameters=[{'use_sim_time': True}], condition=IfCondition(LaunchConfiguration('rviz'))),
    ])
