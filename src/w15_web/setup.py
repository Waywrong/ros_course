import os
from glob import glob
from setuptools import setup

package_name = 'w15_web'

setup(
    name=package_name,
    version='0.1.0',
    packages=[package_name],
    # 網頁（www/）不用裝進 install：瀏覽器直接開 src/w15_web/www/index.html，改了存檔、重新整理就生效
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='course',
    maintainer_email='noreply@example.com',
    description='W15 網頁控制機器人（rosbridge、roslibjs）',
    license='MIT',
    entry_points={
        'console_scripts': [
        ],
    },
)
