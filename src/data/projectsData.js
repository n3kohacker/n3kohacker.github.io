import { TbRobot, TbHeartbeat, TbSmartHome, TbGauge, TbDrone, TbFaceId } from 'react-icons/tb';

const projects = [
  {
    title: 'Holonomic Robot',
    Icon: TbRobot,
    description:
      'Three-wheeled omnidirectional robot utilizing kiwi drive kinematics for full-range motion control. Wirelessly operated via a Nintendo Nunchuck controller over Bluetooth.',
    repoUrl: 'https://github.com/n3kohacker/holonomicrorobot',
  },
  {
    title: 'IoT ECG Monitor',
    Icon: TbHeartbeat,
    description:
      'Real-time electrocardiogram monitoring system built with MQTT messaging protocol. Streams live ECG data to a web dashboard, enabling remote patient monitoring for healthcare providers.',
    repoUrl: 'https://github.com/n3kohacker/Realtime-Heart-Monitor',
  },
  {
    title: 'MQTT Smart Home',
    Icon: TbSmartHome,
    description:
      'Home automation system leveraging MQTT as the messaging protocol to achieve low-latency device control and seamless inter-device communication.',
    repoUrl: null,
  },
  {
    title: 'Smart Power Meter',
    Icon: TbGauge,
    description:
      'IoT-enabled power monitoring device with a real-time dashboard for tracking voltage, power consumption, and electricity costs. Designed for on-grid solar installations to measure energy savings.',
    repoUrl: null,
  },
  {
    title: 'Ultra Long Range Drone',
    Icon: TbDrone,
    description:
      '4G-connected drone system that eliminates traditional range limitations by utilizing cellular data networks for telemetry and control, enabling extended-range autonomous flights.',
    repoUrl: null,
  },
  {
    title: 'Face Recognition System',
    Icon: TbFaceId,
    description:
      'Computer vision application implementing K-Nearest Neighbors (KNN) algorithm for facial recognition. Applicable to attendance tracking, access control, and security systems.',
    repoUrl: 'https://github.com/n3kohacker/facerecognition',
  },
];

export default projects;
