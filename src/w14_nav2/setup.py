import os
from glob import glob
from setuptools import setup

package_name = 'w14_nav2'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        # launch 檔、地圖、RViz 設定都要裝進 install（W09、W13）
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
        (os.path.join('share', package_name, 'maps'), glob('maps/*')),
        (os.path.join('share', package_name, 'rviz'), glob('rviz/*')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W14 Nav2 導航',
    license='MIT',
    entry_points={
        'console_scripts': [
            'goal_sender = w14_nav2.goal_sender:main',   # 要先開 Nav2，並設好機器人的位置
        ],
    },
)
