"""W10 URDF：發布 /joint_states，讓 my_robot.urdf 的兩個輪子一直轉。

robot_state_publisher 只知道 URDF 裡固定的部分；會動的關節（joint）要有人告訴它現在轉到幾度，
那就是 /joint_states（型別 sensor_msgs/msg/JointState）。官方教學用 joint_state_publisher_gui（拉滑桿），
課程 VM 沒有裝，所以自己寫一個：每 0.1 秒把兩個輪子各轉一點。
用法：ros2 launch w10_tf display.launch.py（會一起開）；單獨開：ros2 run w10_tf wheel_spinner
ROS 1 沒有直接對應的檔案。
"""
import rclpy
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from sensor_msgs.msg import JointState

SPEED = 1.0  # 輪子每秒轉幾弧度


class WheelSpinner(Node):
    def __init__(self):
        super().__init__('wheel_spinner')
        self.pub = self.create_publisher(JointState, '/joint_states', 10)
        self.angle = 0.0
        self.timer = self.create_timer(0.1, self.on_timer)

    def on_timer(self):
        self.angle += SPEED * 0.1
        msg = JointState()
        msg.header.stamp = self.get_clock().now().to_msg()
        # 名稱要和 URDF 裡 <joint name="..."> 一樣；position 是轉了幾弧度
        msg.name = ['left_wheel_joint', 'right_wheel_joint']
        msg.position = [self.angle, self.angle]
        self.pub.publish(msg)


def main():
    try:
        rclpy.init()
        rclpy.spin(WheelSpinner())
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
