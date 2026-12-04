"""W10 TF2：放第二隻烏龜 turtle2，用 TF 算出 turtle1 在 turtle2 的哪個方向，讓 turtle2 一直追 turtle1。

用法：一次開好全部：ros2 launch w10_tf turtle_tf.launch.py
（要有 turtlesim，和兩個 turtle_tf_broadcaster：world → turtle1、world → turtle2）
再開一個終端機用鍵盤開 turtle1：ros2 run turtlesim turtle_teleop_key
ROS 1 沒有直接對應的檔案。寫法參考官方教學 Writing a listener (Python)。
"""
import math
import rclpy
from geometry_msgs.msg import Twist
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from rclpy.time import Time
from tf2_ros import TransformException
from tf2_ros.buffer import Buffer
from tf2_ros.transform_listener import TransformListener
from turtlesim.srv import Spawn


class TurtleFollower(Node):
    def __init__(self):
        super().__init__('turtle_follower')
        # Buffer 存下收到的 TF，TransformListener 在背景一直收 /tf 放進 Buffer
        self.tf_buffer = Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)
        self.pub = self.create_publisher(Twist, '/turtle2/cmd_vel', 10)
        # 用 turtlesim 的 /spawn service 放第二隻烏龜（W06 的 service）
        self.spawner = self.create_client(Spawn, '/spawn')
        self.spawned = False
        self.spawning = False
        self.ticks = 0
        self.timer = self.create_timer(0.1, self.on_timer)

    def spawn_turtle2(self):
        if not self.spawner.service_is_ready():
            return
        self.spawning = True
        future = self.spawner.call_async(Spawn.Request(x=4.0, y=2.0, theta=0.0, name='turtle2'))
        future.add_done_callback(self.on_spawned)

    def on_spawned(self, future):
        self.spawned = True
        self.get_logger().info(f'spawned {future.result().name or "turtle2 (already there)"}')

    def on_timer(self):
        if not self.spawned:
            if not self.spawning:
                self.spawn_turtle2()
            return
        try:
            # turtle1 在 turtle2 的座標系裡的位置：x 是前方多遠、y 是左邊多遠。Time() 表示「最新的一筆」
            t = self.tf_buffer.lookup_transform('turtle2', 'turtle1', Time())
        except TransformException as e:
            self.get_logger().info(f'waiting for transform turtle2 -> turtle1: {e}', throttle_duration_sec=1.0)
            return
        x = t.transform.translation.x
        y = t.transform.translation.y
        distance = math.hypot(x, y)
        msg = Twist()
        msg.angular.z = 4.0 * math.atan2(y, x)   # 轉向 turtle1：偏左就左轉、偏右就右轉
        msg.linear.x = 0.5 * distance            # 離越遠走越快
        self.pub.publish(msg)
        self.ticks += 1
        if self.ticks % 10 == 0:                 # 每秒印一次距離
            self.get_logger().info(f'distance to turtle1: {distance:.2f}')


def main():
    try:
        rclpy.init()
        rclpy.spin(TurtleFollower())
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
