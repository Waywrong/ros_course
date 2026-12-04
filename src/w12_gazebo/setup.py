import os
from glob import glob
from setuptools import setup

package_name = 'w12_gazebo'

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
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W12 Gazebo、TurtleBot3',
    license='MIT',
    entry_points={
        'console_scripts': [
            'obstacle_avoider = w12_gazebo.obstacle_avoider:main',   # 要先開 Gazebo 的 TurtleBot3
        ],
    },
)
