"""W16 用 OpenCV 的視窗當遙控器：畫四個按鈕（UP、DOWN、LEFT、RIGHT），用滑鼠點就送速度給 turtlesim。

發布 /turtle1/cmd_vel（geometry_msgs/msg/Twist）。按鈕上的字用英文：OpenCV 的 putText 只畫得出 ASCII（英文字母、數字、符號），中文會變成問號。
用法：
  ros2 run turtlesim turtlesim_node
  ros2 run w16_opencv button_teleop      # 在按鈕視窗按 q 或 Esc（或關掉視窗）結束
對照 ROS 1 版：2026 年 Class-12 的 myNode_ui02.cpp（用 cvui 函式庫畫按鈕）。
這裡不用 cvui（它是 C++ 的），改用 OpenCV 內建的滑鼠事件 setMouseCallback：點一下，OpenCV 就呼叫我們的函式。
"""
import cv2
import numpy as np
import rclpy
from geometry_msgs.msg import Twist
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node

WINDOW = 'turtle buttons'
WIDTH, HEIGHT = 400, 220
# 按鈕：名字 → (左上角 x, y, 寬, 高), 前進速度, 轉的速度。方向和 W03 鍵盤的方向鍵一樣
BUTTONS = {
    'UP': ((150, 20, 100, 80), 2.0, 0.0),
    'LEFT': ((40, 120, 100, 80), 0.0, 2.0),
    'DOWN': ((150, 120, 100, 80), -2.0, 0.0),
    'RIGHT': ((260, 120, 100, 80), 0.0, -2.0),
}
GRAY, ORANGE, BLACK = (200, 200, 200), (0, 140, 255), (0, 0, 0)   # (藍, 綠, 紅)


class ButtonTeleop(Node):
    def __init__(self):
        super().__init__('button_teleop')
        self.pub = self.create_publisher(Twist, '/turtle1/cmd_vel', 10)
        self.lit = None          # 剛按過的按鈕亮橘色，0.3 秒
        self.lit_until = 0.0
        self.done = False
        # WINDOW_GUI_NORMAL：不要上方的工具列和下方的狀態列，視窗只剩圖（滑鼠的 x、y 本來就是圖上的像素）
        cv2.namedWindow(WINDOW, cv2.WINDOW_AUTOSIZE | cv2.WINDOW_GUI_NORMAL)
        cv2.setMouseCallback(WINDOW, self.on_mouse)
        self.timer = self.create_timer(1 / 30, self.refresh)   # 一秒畫 30 次，也順便讓 OpenCV 處理滑鼠和鍵盤

    def now(self):
        return self.get_clock().now().nanoseconds / 1e9

    def on_mouse(self, event, x, y, flags, param):
        if event != cv2.EVENT_LBUTTONDOWN:   # 只管左鍵按下去的那一下
            return
        for name, ((bx, by, bw, bh), linear, angular) in BUTTONS.items():
            if bx <= x < bx + bw and by <= y < by + bh:
                msg = Twist()
                msg.linear.x = linear
                msg.angular.z = angular
                self.pub.publish(msg)
                self.get_logger().info(f'{name}: linear.x={linear:.1f}, angular.z={angular:.1f}')
                self.lit, self.lit_until = name, self.now() + 0.3

    def refresh(self):
        img = np.full((HEIGHT, WIDTH, 3), 255, dtype=np.uint8)
        for name, ((bx, by, bw, bh), _, _) in BUTTONS.items():
            color = ORANGE if name == self.lit and self.now() < self.lit_until else GRAY
            cv2.rectangle(img, (bx, by), (bx + bw, by + bh), color, -1)   # 塗滿的方塊
            cv2.rectangle(img, (bx, by), (bx + bw, by + bh), BLACK, 2)    # 黑框
            (tw, th), _ = cv2.getTextSize(name, cv2.FONT_HERSHEY_SIMPLEX, 0.7, 2)
            cv2.putText(img, name, (bx + (bw - tw) // 2, by + (bh + th) // 2), cv2.FONT_HERSHEY_SIMPLEX, 0.7, BLACK, 2)
        cv2.imshow(WINDOW, img)
        key = cv2.waitKey(1) & 0xFF   # 滑鼠事件也是在 waitKey 裡面被處理的
        closed = cv2.getWindowProperty(WINDOW, cv2.WND_PROP_VISIBLE) < 1   # 視窗被按 X 關掉了
        if key in (ord('q'), 27) or closed:
            self.get_logger().info('quit')
            self.done = True


def main():
    rclpy.init()
    node = ButtonTeleop()
    try:
        while rclpy.ok() and not node.done:   # 不用 spin：按 q 之後要能自己結束
            rclpy.spin_once(node, timeout_sec=0.1)
    except (KeyboardInterrupt, ExternalShutdownException):
        pass
    finally:
        cv2.destroyAllWindows()
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
