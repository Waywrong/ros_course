"""W14 導航目標的 action client：送 Nav2 一個目標點，印出還剩幾公尺和最後結果；按 Ctrl-C 會先取消再結束。

用法：ros2 run w14_nav2 goal_sender 2.5 1.0        # 走到地圖上的 (2.5, 1.0)，方向 0 度
     ros2 run w14_nav2 goal_sender 2.5 1.0 90     # 最後朝 90 度（逆時針）
寫法和 W08 的 fibonacci_client 一樣，只是 action 換成 Nav2 的 navigate_to_pose（nav2_msgs/action/NavigateToPose），
而且 Ctrl-C 改成只設一個旗標（見 main 的註解）。
要先開 Nav2，並在 RViz 用 2D Pose Estimate 設好機器人的位置。
"""
import math
import signal
import sys
import rclpy
from action_msgs.msg import GoalStatus
from rclpy.action import ActionClient
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from rclpy.signals import SignalHandlerOptions
from rclpy.utilities import remove_ros_args
from nav2_msgs.action import NavigateToPose


stop = {'ctrl_c': False}


def on_sigint(signum, frame):
    stop['ctrl_c'] = True


def wait_for(node, future):
    """等 future 完成，傳回它的結果。每 0.5 秒醒來一次，看看有沒有按 Ctrl-C。"""
    while not future.done():
        if stop['ctrl_c']:
            raise KeyboardInterrupt
        if not rclpy.ok():
            raise ExternalShutdownException()
        rclpy.spin_until_future_complete(node, future, timeout_sec=0.5)
    return future.result()


def make_goal(node, x, y, yaw_deg):
    goal = NavigateToPose.Goal()
    goal.pose.header.frame_id = 'map'                       # 目標是地圖上的座標
    goal.pose.header.stamp = node.get_clock().now().to_msg()
    goal.pose.pose.position.x = x
    goal.pose.pose.position.y = y
    yaw = math.radians(yaw_deg)                             # 方向用四元數表示：只轉 z 軸（W10）
    goal.pose.pose.orientation.z = math.sin(yaw / 2)
    goal.pose.pose.orientation.w = math.cos(yaw / 2)
    return goal


def main():
    args = remove_ros_args(sys.argv)
    if len(args) < 3:
        print('usage: ros2 run w14_nav2 goal_sender X Y [YAW_DEG]')
        return 2
    x, y = float(args[1]), float(args[2])
    yaw_deg = float(args[3]) if len(args) > 3 else 0.0
    # 和 W08 一樣：Ctrl-C 交給我們處理，ROS 還開著，才來得及通知 Nav2「取消這個目標」。
    # 不同的是 Ctrl-C 只設一個旗標，由 wait_for 在安全的地方檢查：Nav2 的 feedback 每秒好幾筆，
    # 直接丟 KeyboardInterrupt 的話，有時剛好打斷 rclpy 收 feedback，變成 TypeError，
    # 取消就沒送出去，機器人照樣往目標走（2026-12-05 實測）
    rclpy.init(signal_handler_options=SignalHandlerOptions.NO)
    signal.signal(signal.SIGINT, on_sigint)
    node = Node('goal_sender')
    client = ActionClient(node, NavigateToPose, 'navigate_to_pose')
    send_future = None
    goal_handle = None
    code = 0
    last = {'t': None}
    try:
        node.get_logger().info('waiting for navigate_to_pose ...')
        while not client.wait_for_server(timeout_sec=0.5):
            if stop['ctrl_c']:
                raise KeyboardInterrupt

        def on_feedback(msg):
            fb = msg.feedback
            now = node.get_clock().now()
            # feedback 很密（每秒好幾次）：每 2 秒印一次就好
            if last['t'] is None or (now - last['t']).nanoseconds >= 2e9:
                last['t'] = now
                p = fb.current_pose.pose.position
                node.get_logger().info(f'at ({p.x:.2f}, {p.y:.2f}), {fb.distance_remaining:.2f} m to go')

        node.get_logger().info(f'goal: ({x:.2f}, {y:.2f}), {yaw_deg:.0f} deg')
        send_future = client.send_goal_async(make_goal(node, x, y, yaw_deg), feedback_callback=on_feedback)
        goal_handle = wait_for(node, send_future)
        if not goal_handle.accepted:
            node.get_logger().info('goal rejected')
            code = 1
        else:
            response = wait_for(node, goal_handle.get_result_async())
            if response.status == GoalStatus.STATUS_SUCCEEDED:
                node.get_logger().info('arrived')
            elif response.status == GoalStatus.STATUS_CANCELED:
                node.get_logger().info('goal canceled')
                code = 1
            else:
                # 走不到（例如目標在牆裡）：Nav2 回 ABORTED，result 裡有錯誤碼和說明
                r = response.result
                node.get_logger().info(
                    f'goal ended with status {response.status}: error {r.error_code} {r.error_msg}')
                code = 1
    except KeyboardInterrupt:
        code = 1
        if goal_handle is None and send_future is not None:
            # 目標送出去了、Nav2 還沒回覆就按了 Ctrl-C：等它回覆（最多 2 秒）才有東西可以取消，
            # 不然我們結束了，機器人照樣出發
            rclpy.spin_until_future_complete(node, send_future, timeout_sec=2.0)
            goal_handle = send_future.result() if send_future.done() else None
            if goal_handle is None:
                # 等不到回覆：這個目標之後還是可能被接受。提醒使用者自己確認、必要時取消
                node.get_logger().info('no answer to the goal yet; if the robot starts moving, cancel it '
                                       '(ros2 service call /navigate_to_pose/_action/cancel_goal '
                                       'action_msgs/srv/CancelGoal "{}")')
        if goal_handle is not None and goal_handle.accepted:
            node.get_logger().info('Ctrl-C: canceling the goal ...')
            cancel_future = goal_handle.cancel_goal_async()
            rclpy.spin_until_future_complete(node, cancel_future, timeout_sec=3.0)
            if not cancel_future.done():
                node.get_logger().info('no reply to the cancel request')
            elif cancel_future.result().goals_canceling:
                node.get_logger().info('canceled')
            else:
                # 有回覆但沒取消，例如剛好在這一刻到達了（return_code 3：目標已經結束）
                node.get_logger().info(f'not canceled (return code {cancel_future.result().return_code})')
    except ExternalShutdownException:
        code = 1
    finally:
        node.destroy_node()
        rclpy.try_shutdown()
    return code


if __name__ == '__main__':
    sys.exit(main())
