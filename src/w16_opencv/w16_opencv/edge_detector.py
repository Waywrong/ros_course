"""W16 OpenCV＋cv_bridge：收 ROS 的影像，用 OpenCV 找邊緣（Canny），把結果當成新的影像送出去。

訂閱 image（sensor_msgs/msg/Image，例如 cam2image 送的 /image），發布 image_edges（黑底白線，mono8）。
用法：
  ros2 run image_tools cam2image --ros-args -p burger_mode:=true    # 不用鏡頭：一直跳動的漢堡圖
  ros2 run w16_opencv edge_detector
  ros2 run rqt_image_view rqt_image_view /image_edges               # 看結果（也可以選 /image 看原圖）
  ros2 run w16_opencv edge_detector --ros-args -p low:=50 -p high:=150
對照 ROS 1 版：2026 年 Class-11、12 的 OpenCV 範例是 C++、讀圖片檔或自己畫圖，沒有收 ROS 影像的版本。
"""
import cv2
import rclpy
from cv_bridge import CvBridge
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from sensor_msgs.msg import Image


class EdgeDetector(Node):
    def __init__(self):
        super().__init__('edge_detector')
        # Canny 的兩個門檻（W07 的參數）。比的是亮度變化的「斜率」（Sobel 梯度），不是亮度差：
        # 直的邊大約是相鄰兩格亮度差的 4 倍，所以 high=200 約等於亮度差 50。
        # 大於 high 的一定是邊緣；介於 low 和 high 之間、又連著邊緣的也算
        self.low = self.declare_parameter('low', 100).value
        self.high = self.declare_parameter('high', 200).value
        self.bridge = CvBridge()   # ROS 影像 ↔ OpenCV 影像（numpy 陣列）互換
        self.pub = self.create_publisher(Image, 'image_edges', 10)
        self.sub = self.create_subscription(Image, 'image', self.on_image, 10)
        self.frames = 0
        self.last = None
        self.timer = self.create_timer(1.0, self.report)   # 每秒印一次：收到幾張、最後一張的邊緣有多少

    def on_image(self, msg):
        frame = self.bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')   # ROS → OpenCV：高 x 寬 x 3（藍、綠、紅）
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)                    # 彩色 → 灰階
        edges = cv2.Canny(gray, self.low, self.high)                      # 邊緣是 255（白），其他是 0（黑）
        out = self.bridge.cv2_to_imgmsg(edges, encoding='mono8')          # OpenCV → ROS
        out.header = msg.header   # 時間戳、frame_id 照抄原圖：這張是「同一個時刻」的處理結果
        self.pub.publish(out)
        self.frames += 1
        self.last = (frame.shape[1], frame.shape[0], msg.encoding, cv2.countNonZero(edges))

    def report(self):
        if self.last is None:
            self.get_logger().info('waiting for image')
            return
        w, h, encoding, n = self.last
        self.get_logger().info(f'{self.frames} images/s, {w}x{h} {encoding}, edge pixels {n} ({100 * n / (w * h):.1f}%)')
        self.frames = 0


def main():
    rclpy.init()
    node = EdgeDetector()
    try:
        rclpy.spin(node)
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
