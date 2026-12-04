"""W10 TF2：turtlesim、兩個 turtle_tf_broadcaster（turtle1、turtle2）和 turtle_follower 一次開好。

用法：ros2 launch w10_tf turtle_tf.launch.py
再開一個終端機：ros2 run turtlesim turtle_teleop_key（開 turtle1，turtle2 會追過來）
ROS 1 沒有直接對應的檔案。
"""
from launch import LaunchDescription
from launch_ros.actions import Node


def generate_launch_description():
    return LaunchDescription([
        Node(package='turtlesim', executable='turtlesim_node', name='turtlesim'),
        # 同一個程式開兩份：用 name= 改名（W09），用參數 turtlename 指定要轉換哪一隻
        Node(package='w10_tf', executable='turtle_tf_broadcaster', name='broadcaster1',
             parameters=[{'turtlename': 'turtle1'}]),
        Node(package='w10_tf', executable='turtle_tf_broadcaster', name='broadcaster2',
             parameters=[{'turtlename': 'turtle2'}]),
        Node(package='w10_tf', executable='turtle_follower', output='screen'),
    ])
