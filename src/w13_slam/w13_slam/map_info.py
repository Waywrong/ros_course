"""W13：讀 slam_toolbox 發的地圖 /map（nav_msgs/msg/OccupancyGrid），印出地圖多大、探索了多少。

用法：ros2 run w13_slam map_info
地圖是一格一格的：data 從左下角開始一列一列排，每格一個數字。
  -1     不知道（雷射還沒照到）
  0～100 有東西的機率（%）；slam_toolbox 只用 0（空地）和 100（障礙物）
這裡照 map_saver_cli 存檔時的預設門檻（它印的 WARN：free 0.25、occupied 0.65）：
0～25 算空地、65～100 算障礙物，其他（-1、26～64）算不知道。
"""
import rclpy
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from rclpy.qos import DurabilityPolicy, QoSProfile, ReliabilityPolicy
from nav_msgs.msg import OccupancyGrid


class MapInfo(Node):
    def __init__(self):
        super().__init__('map_info')
        # /map 是 transient local（和 /tf_static 一樣）：訂閱端也這樣設，晚開也能一接上就拿到最後一張地圖。
        # 用預設（VOLATILE）要等下一次發布：slam_toolbox 每 5 秒一次；只發一次的（W14 的 map_server）就等不到
        qos = QoSProfile(depth=1, durability=DurabilityPolicy.TRANSIENT_LOCAL,
                         reliability=ReliabilityPolicy.RELIABLE)
        self.create_subscription(OccupancyGrid, '/map', self.on_map, qos)
        self.get_logger().info('waiting for /map')

    def on_map(self, msg):
        info = msg.info
        cells = info.width * info.height
        occupied = sum(1 for v in msg.data if 65 <= v <= 100)
        free = sum(1 for v in msg.data if 0 <= v <= 25)
        unknown = cells - occupied - free
        pct = lambda n: 100.0 * n / cells if cells else 0.0
        self.get_logger().info(
            f'{info.width} x {info.height} cells = {info.width * info.resolution:.2f} x '
            f'{info.height * info.resolution:.2f} m ({info.resolution:.3f} m/cell), '
            f'origin ({info.origin.position.x:.2f}, {info.origin.position.y:.2f}): '
            f'free {pct(free):.1f}%, occupied {pct(occupied):.1f}%, unknown {pct(unknown):.1f}%')


def main():
    rclpy.init()
    node = MapInfo()
    try:
        rclpy.spin(node)
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
