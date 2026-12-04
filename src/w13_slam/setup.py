import os
from glob import glob
from setuptools import setup

package_name = 'w13_slam'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        # launch 檔、RViz 設定檔都要裝進 install（W09、W10）
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
        (os.path.join('share', package_name, 'rviz'), glob('rviz/*.rviz')),
        # 課程錄好的 bag（Gazebo 的 turtlebot3_world 繞兩圈）
        (os.path.join('share', package_name, 'bag', 'tb3_world'), glob('bag/tb3_world/*')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W13 SLAM（slam_toolbox）',
    license='MIT',
    entry_points={
        'console_scripts': [
            'map_info = w13_slam.map_info:main',   # 要先開 slam_toolbox（或任何發 /map 的 node）
        ],
    },
)
