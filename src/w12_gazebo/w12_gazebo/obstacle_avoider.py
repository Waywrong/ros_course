"""W12 Gazebo：TurtleBot3 一直往前走，前方有東西就原地左轉，直到前方沒有東西再繼續走。

訂閱 /scan（雷射，sensor_msgs/msg/LaserScan），發布 /cmd_vel（速度，geometry_msgs/msg/TwistStamped）。
用法：先開模擬 ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py，再
  ros2 run w12_gazebo obstacle_avoider
  ros2 run w12_gazebo obstacle_avoider --ros-args -p stop_distance:=0.3
或一次開好：ros2 launch w12_gazebo avoid.launch.py
ROS 1 沒有直接對應的檔案。
"""
import math
import rclpy
from geometry_msgs.msg import TwistStamped
from rcl_interfaces.msg import ParameterDescriptor
from rclpy.duration import Duration
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from rclpy.signals import SignalHandlerOptions
from sensor_msgs.msg import LaserScan

FRONT_DEG = 30      # 「前方」是正前方左右各幾度
SCAN_TIMEOUT = 2.0  # 幾秒沒收到雷射就停車


class ObstacleAvoider(Node):
    def __init__(self):
        super().__init__('obstacle_avoider')
        # 參數（W07）：前方的東西比 stop_distance 近就轉彎；前進、轉彎的速度。
        # dynamic_typing=True 加上 float()：打 stop_distance:=1（整數）也可以，同 W07 的 my_node04
        self.stop_distance = self.number_parameter('stop_distance', 0.5)   # 公尺
        self.speed = self.number_parameter('speed', 0.15)                  # 公尺／秒
        self.turn_speed = self.number_parameter('turn_speed', 1.0)         # 弧度／秒，正的是左轉
        # TurtleBot3 在 Jazzy 收的是 TwistStamped（Twist 外面多一個 header），和 turtlesim 的 Twist 不同
        self.pub = self.create_publisher(TwistStamped, '/cmd_vel', 10)
        self.create_subscription(LaserScan, '/scan', self.on_scan, 10)
        self.turning = None
        self.last_scan = None
        # 每 0.5 秒檢查一次：超過 SCAN_TIMEOUT 秒沒收到雷射（模擬關了或卡住），就停車。
        # 這個 timer 也讓 Ctrl-C 一定按得掉：一個 callback 都沒有的時候，Python 收不到 Ctrl-C
        self.create_timer(0.5, self.check_scan)

    def number_parameter(self, name, default):
        self.declare_parameter(name, default, ParameterDescriptor(dynamic_typing=True))
        return float(self.get_parameter(name).value)

    def front_distance(self, scan):
        """前方 ±FRONT_DEG 度內最近的東西有多遠；沒有東西就是 inf。"""
        nearest = math.inf
        for i, r in enumerate(scan.ranges):
            # 第 i 個距離的方向：angle_min + i × angle_increment（弧度；0 是正前方，逆時針為正）
            deg = math.degrees(scan.angle_min + i * scan.angle_increment)
            deg = (deg + 180) % 360 - 180          # 換成 -180～180 度，右前方是負的
            # 量不到的（太近、太遠）是 inf 或超出 range_min～range_max，不算
            if abs(deg) <= FRONT_DEG and scan.range_min <= r <= scan.range_max:
                nearest = min(nearest, r)
        return nearest

    def check_scan(self):
        if self.last_scan is None:
            return
        if (self.get_clock().now() - self.last_scan).nanoseconds > SCAN_TIMEOUT * 1e9:
            self.get_logger().warn(f'no /scan for {SCAN_TIMEOUT:.0f} s: stop', throttle_duration_sec=10.0)
            self.send(0.0, 0.0)
            self.turning = None

    def on_scan(self, scan):
        self.last_scan = self.get_clock().now()
        d = self.front_distance(scan)
        turning = d < self.stop_distance
        if turning != self.turning:                # 狀態改變時才印，不然每秒印 5 行
            self.turning = turning
            turn = 'turn left' if self.turn_speed > 0 else 'turn right'
            self.get_logger().info(f'front {d:.2f} m: ' + (turn if turning else 'go forward'))
        if turning:
            self.send(0.0, self.turn_speed)
        else:
            self.send(self.speed, 0.0)

    def send(self, linear, angular):
        msg = TwistStamped()
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'base_link'
        msg.twist.linear.x = linear     # 往前多快
        msg.twist.angular.z = angular   # 轉多快
        self.pub.publish(msg)


def main():
    # Gazebo 裡的輪子會一直照「最後收到的速度」轉，程式結束了機器人還在跑。
    # 所以 Ctrl-C 由這個程式自己處理（signal_handler_options=NO），結束前先送一次速度 0。
    rclpy.init(signal_handler_options=SignalHandlerOptions.NO)
    node = ObstacleAvoider()
    try:
        rclpy.spin(node)
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        node.send(0.0, 0.0)
        # 等收的人（bridge）確認收到再關，最多 1 秒：電腦很忙時，馬上關掉的話這一筆可能還沒送出去
        node.pub.wait_for_all_acked(Duration(seconds=1.0))
        node.get_logger().info('stopped')
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
