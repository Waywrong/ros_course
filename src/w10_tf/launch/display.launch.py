"""W10 URDF＋RViz：robot_state_publisher 讀 my_robot.urdf、wheel_spinner 轉輪子、RViz 顯示。

用法：ros2 launch w10_tf display.launch.py
      ros2 launch w10_tf display.launch.py rviz:=false     # 不開 RViz（只發布 TF）
ROS 1 沒有直接對應的檔案（ROS 1 版用 roslaunch urdf_tutorial display.launch）。
"""
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.conditions import IfCondition
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node


def generate_launch_description():
    share = get_package_share_directory('w10_tf')
    # robot_description 參數要的是 URDF 的「內容」，不是檔名，所以先讀出來
    with open(os.path.join(share, 'urdf', 'my_robot.urdf')) as f:
        urdf = f.read()
    return LaunchDescription([
        DeclareLaunchArgument('rviz', default_value='true', description='要不要開 RViz'),
        # robot_state_publisher：照 URDF 和 /joint_states 算出每個 link 的 TF，也把 URDF 放到 /robot_description
        Node(package='robot_state_publisher', executable='robot_state_publisher',
             parameters=[{'robot_description': urdf}]),
        Node(package='w10_tf', executable='wheel_spinner'),
        # -d：開啟時讀設定檔（Fixed Frame、要顯示哪些東西）
        Node(package='rviz2', executable='rviz2', arguments=['-d', os.path.join(share, 'rviz', 'display.rviz')],
             condition=IfCondition(LaunchConfiguration('rviz'))),
    ])
