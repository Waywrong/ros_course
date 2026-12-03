"""W08 action client 的第二個例子：用 turtlesim 自己的 action，讓烏龜依序面向東、北、西、南。

action 名稱 /turtle1/rotate_absolute，型別 turtlesim/action/RotateAbsolute（goal：theta，feedback：remaining，result：delta）。
用法：先開 ros2 run turtlesim turtlesim_node，再 ros2 run w08_action rotate_client
每個方向都等到 result（轉完）才送下一個，印出目標角度和 result 的 delta（起點角度減終點角度，逆時針轉時是負的）。按 Ctrl-C 會先取消目前的 goal 再結束。
ROS 1 沒有對應的檔案（ROS 1 的 turtlesim 沒有 action）。寫法照 fibonacci_client.py。
"""
import math
import sys
import rclpy
from action_msgs.msg import GoalStatus
from rclpy.action import ActionClient
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from rclpy.signals import SignalHandlerOptions
from turtlesim.action import RotateAbsolute

# turtlesim 的角度：0 朝右（東），逆時針為正，單位是弧度
DIRECTIONS = [('east', 0.0), ('north', math.pi / 2), ('west', math.pi), ('south', -math.pi / 2)]


def wait_for(node, future):
    """等 future 完成（和 fibonacci_client 的一樣）：每 0.5 秒醒來一次，Ctrl-C 才能隨時中斷。"""
    while not future.done():
        if not rclpy.ok():
            raise ExternalShutdownException()
        rclpy.spin_until_future_complete(node, future, timeout_sec=0.5)
    return future.result()


def main():
    # 關掉 rclpy 自己的 Ctrl-C 處理：Ctrl-C 時 ROS 還開著，才來得及通知 turtlesim 取消
    rclpy.init(signal_handler_options=SignalHandlerOptions.NO)
    node = Node('rotate_client')
    client = ActionClient(node, RotateAbsolute, '/turtle1/rotate_absolute')
    goal_handle = None
    code = 0
    try:
        node.get_logger().info('waiting for /turtle1/rotate_absolute (is turtlesim running?) ...')
        client.wait_for_server()
        for name, theta in DIRECTIONS:
            # 一次送一個 goal，等到 result（轉完）才送下一個方向
            goal_handle = wait_for(node, client.send_goal_async(RotateAbsolute.Goal(theta=theta)))
            if not goal_handle.accepted:
                node.get_logger().info(f'{name}: goal rejected')
                code = 1
                break
            response = wait_for(node, goal_handle.get_result_async())
            if response.status != GoalStatus.STATUS_SUCCEEDED:
                node.get_logger().info(f'{name}: goal ended with status {response.status}')
                code = 1
                break
            node.get_logger().info(f'{name}: theta={theta:.2f} delta={response.result.delta:.2f}')
    except KeyboardInterrupt:
        code = 1
        if goal_handle is not None and goal_handle.accepted:
            node.get_logger().info('Ctrl-C: canceling the goal ...')
            rclpy.spin_until_future_complete(node, goal_handle.cancel_goal_async(), timeout_sec=3.0)
    except ExternalShutdownException:
        code = 1
    finally:
        node.destroy_node()
        rclpy.try_shutdown()
    return code


if __name__ == '__main__':
    sys.exit(main())
