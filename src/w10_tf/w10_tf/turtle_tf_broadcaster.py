"""W10 TF2：把烏龜的位置（/<烏龜名>/pose）變成 TF：world → <烏龜名>。

用法：先開 ros2 run turtlesim turtlesim_node，再
  ros2 run w10_tf turtle_tf_broadcaster                                   # 預設是 turtle1
  ros2 run w10_tf turtle_tf_broadcaster --ros-args -p turtlename:=turtle2
看結果：ros2 run tf2_ros tf2_echo world turtle1
ROS 1 沒有直接對應的檔案。寫法參考官方教學 Writing a broadcaster (Python)，改成不需要 tf_transformations。
"""
import math
import rclpy
from geometry_msgs.msg import TransformStamped
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from tf2_ros import TransformBroadcaster
from turtlesim.msg import Pose


class TurtleTfBroadcaster(Node):
    def __init__(self):
        super().__init__('turtle_tf_broadcaster')
        # 參數 turtlename：要轉換哪一隻烏龜（同一個程式開兩份，一份給 turtle1、一份給 turtle2）
        self.turtlename = self.declare_parameter('turtlename', 'turtle1').value
        self.broadcaster = TransformBroadcaster(self)
        self.create_subscription(Pose, f'/{self.turtlename}/pose', self.on_pose, 10)
        self.get_logger().info(f'broadcasting world -> {self.turtlename}')

    def on_pose(self, pose):
        t = TransformStamped()
        t.header.stamp = self.get_clock().now().to_msg()   # 這個轉換是什麼時候的
        t.header.frame_id = 'world'                         # 父座標系
        t.child_frame_id = self.turtlename                  # 子座標系
        # 平移：烏龜在 world 裡的位置（turtlesim 是平面，z = 0）
        t.transform.translation.x = pose.x
        t.transform.translation.y = pose.y
        t.transform.translation.z = 0.0
        # 旋轉：繞 z 軸轉 theta。TF 用四元數（quaternion）表示旋轉，只繞 z 軸時是 (0, 0, sin(θ/2), cos(θ/2))
        t.transform.rotation.x = 0.0
        t.transform.rotation.y = 0.0
        t.transform.rotation.z = math.sin(pose.theta / 2)
        t.transform.rotation.w = math.cos(pose.theta / 2)
        self.broadcaster.sendTransform(t)


def main():
    try:
        rclpy.init()
        rclpy.spin(TurtleTfBroadcaster())
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
