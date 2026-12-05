from setuptools import setup

package_name = 'w16_opencv'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W16 OpenCV、cv_bridge',
    license='MIT',
    entry_points={
        'console_scripts': [
            'edge_detector = w16_opencv.edge_detector:main',          # 收影像、找邊緣、送出去（cv_bridge）
            'turtle_trajectory = w16_opencv.turtle_trajectory:main',  # 用 OpenCV 畫烏龜的軌跡
            'button_teleop = w16_opencv.button_teleop:main',          # OpenCV 視窗上的按鈕遙控烏龜
        ],
    },
)
