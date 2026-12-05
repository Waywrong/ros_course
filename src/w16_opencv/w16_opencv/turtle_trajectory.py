"""W16 用 OpenCV 畫圖：訂閱烏龜的位置，把走過的路畫成一張圖，開視窗顯示，也當成 ROS 影像送出去。

訂閱 /turtle1/pose（turtlesim/msg/Pose），發布 turtle_trajectory（sensor_msgs/msg/Image，bgr8，500 x 500）。
用法：
  ros2 run turtlesim turtlesim_node
  ros2 run turtlesim turtle_teleop_key        # 用方向鍵開烏龜
  ros2 run w16_opencv turtle_trajectory
  ros2 run w16_opencv turtle_trajectory --ros-args -p show:=false     # 不開視窗，只送影像
對照 ROS 1 版：2026 年 Class-11 的 myNodeCV01.cpp（訂閱 turtlesim/Pose，用 circle 把軌跡一點一點畫出來，imshow）。
"""
import math

import cv2
import numpy as np
import rclpy
from cv_bridge import CvBridge
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from sensor_msgs.msg import Image
from turtlesim.msg import Pose

SIZE = 500              # 圖的寬、高（像素）
SCALE = SIZE / 11.09    # turtlesim 的畫面是 0～11.09 單位：1 單位幾個像素
WINDOW = 'turtle trajectory'
# OpenCV 的顏色順序是 (藍, 綠, 紅)，不是 (紅, 綠, 藍)
WHITE, GRID, BLUE, RED, BLACK = (255, 255, 255), (225, 225, 225), (255, 0, 0), (0, 0, 255), (0, 0, 0)


def to_px(x, y):
    """turtlesim 的座標 → 影像的像素。影像的 y 往下增加，turtlesim 的 y 往上，所以要反過來。"""
    return int(round(x * SCALE)), int(round(SIZE - y * SCALE))


class TurtleTrajectory(Node):
    def __init__(self):
        super().__init__('turtle_trajectory')
        self.show = self.declare_parameter('show', True).value
        self.shown = False   # 視窗已經畫出來過了沒
        if self.show:
            # WINDOW_GUI_NORMAL：不要上方的工具列和下方的狀態列（Ubuntu 的 OpenCV 用 Qt 畫視窗，預設有一排縮放按鈕）
            cv2.namedWindow(WINDOW, cv2.WINDOW_AUTOSIZE | cv2.WINDOW_GUI_NORMAL)
        self.bridge = CvBridge()
        self.points = []     # 走過的點（turtlesim 座標）
        self.pose = None     # 最新的位置
        self.sub = self.create_subscription(Pose, '/turtle1/pose', self.on_pose, 10)
        self.pub = self.create_publisher(Image, 'turtle_trajectory', 10)
        self.timer = self.create_timer(0.1, self.draw)          # 一秒畫 10 次就夠了（turtlesim 一秒送 60 多筆位置）
        self.log_timer = self.create_timer(2.0, self.report)

    def on_pose(self, msg):
        self.pose = msg
        # 和上一點差不到 0.02 單位就不記：烏龜停著的時候，點才不會一直變多
        if not self.points or math.dist(self.points[-1], (msg.x, msg.y)) > 0.02:
            self.points.append((msg.x, msg.y))

    def draw(self):
        img = np.full((SIZE, SIZE, 3), WHITE, dtype=np.uint8)   # 一張白紙：高 x 寬 x 3
        for i in range(1, 12):                                   # 每 1 單位一條淺灰色的格線
            v = int(round(i * SCALE))
            cv2.line(img, (v, 0), (v, SIZE - 1), GRID, 1)
            cv2.line(img, (0, SIZE - v), (SIZE - 1, SIZE - v), GRID, 1)
        if len(self.points) > 1:                                 # 走過的路：藍色的線
            pts = np.array([to_px(x, y) for x, y in self.points], dtype=np.int32)
            cv2.polylines(img, [pts], False, BLUE, 2)
        if self.pose is not None:                                # 現在的位置：紅點，加一條線指出頭朝哪裡
            p = self.pose
            c = to_px(p.x, p.y)
            cv2.circle(img, c, 8, RED, -1)                       # 最後的 -1：塗滿
            cv2.line(img, c, to_px(p.x + 0.6 * math.cos(p.theta), p.y + 0.6 * math.sin(p.theta)), RED, 2)
            cv2.putText(img, f'x={p.x:.2f} y={p.y:.2f}', (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, BLACK, 2)
        msg = self.bridge.cv2_to_imgmsg(img, encoding='bgr8')
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'turtle_trajectory'
        self.pub.publish(msg)
        if self.show:
            # 視窗被按 X 關掉了：不再顯示（不然下一次 imshow 會再開一個新視窗），影像照樣送
            if self.shown and cv2.getWindowProperty(WINDOW, cv2.WND_PROP_VISIBLE) < 1:
                self.show = False
                self.get_logger().info('window closed; still publishing turtle_trajectory')
                return
            cv2.imshow(WINDOW, img)
            cv2.waitKey(1)   # 一定要有：OpenCV 在這裡才真的把視窗畫出來
            self.shown = True

    def report(self):
        if self.pose is None:
            self.get_logger().info('waiting for /turtle1/pose (is turtlesim running?)')
        else:
            self.get_logger().info(f'{len(self.points)} points, now at x={self.pose.x:.2f} y={self.pose.y:.2f}')


def main():
    rclpy.init()
    node = TurtleTrajectory()
    try:
        rclpy.spin(node)
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        if node.show:
            cv2.destroyAllWindows()
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
