import os
from glob import glob
from setuptools import setup

package_name = 'w10_tf'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        # launch 檔、URDF、RViz 設定檔都要裝進 install（W09）
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
        (os.path.join('share', package_name, 'urdf'), glob('urdf/*.urdf')),
        (os.path.join('share', package_name, 'rviz'), glob('rviz/*.rviz')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W10 TF2、URDF、RViz',
    license='MIT',
    entry_points={
        'console_scripts': [
            'turtle_tf_broadcaster = w10_tf.turtle_tf_broadcaster:main',   # 要先開 turtlesim
            'turtle_follower = w10_tf.turtle_follower:main',               # 要先開 turtlesim
            'wheel_spinner = w10_tf.wheel_spinner:main',
        ],
    },
)
