---
sidebar_position: 3
---

# Chapter 3: The Digital Twin (Gazebo & Unity)

## 3.1 Introduction to Robot Simulation

Before we let a 50kg robot loose in the real world, we must first test its "brain" in a safe, controlled environment. This is the role of **Simulation**. A simulator is a physics engine (like a video game engine) that mimics gravity, friction, collisions, and sensor data.

### Why Simulate?

1.  **Safety:** A crashing robot breaks itself and hurts people. In simulation, a crash is just a reset button.
2.  **Cost:** Robots are expensive. With simulation, every student can have their own virtual robot.
3.  **Speed:** You can run simulations faster than real-time (e.g., training a reinforcement learning agent for 1000 years in 1 day).
4.  **Repeatability:** In the real world, lighting changes, batteries die, and Wi-Fi drops. In simulation, you control every variable perfectly.

This chapter focuses on **Gazebo**, the standard simulator for ROS 2. We will also briefly touch upon **Unity**, which offers higher visual fidelity for human-robot interaction.

## 3.2 Gazebo: The Physics Playground

Gazebo (specifically the new **Gazebo Sim**, formerly Ignition) is designed for accurate physics. It simulates:
*   **Rigid Body Dynamics:** How objects move and collide (using engines like Bullet, Dart, or PhysX).
*   **Sensors:** Cameras, LiDAR, IMU, GPS, Force/Torque sensors.
*   **Rendering:** Basic visualization of the scene.
*   **Plugins:** You can write C++ code to control the simulation world (e.g., spawn a ball when a button is pressed).

### Gazebo Architecture
Gazebo consists of two main processes:
1.  **Server (`gz-server`):** Runs the physics loop. It calculates forces, torques, and collisions. This is headless (no window).
2.  **Client (`gz-client`):** Connects to the server and renders the 3D scene for you to see. It handles user input (mouse/keyboard).

## 3.3 Describing the Body: URDF

To simulate a robot, we must first describe its physical structure to the computer. We use **URDF (Unified Robot Description Format)**, which is an XML file format.

### URDF Structure
A robot is a tree of **Links** connected by **Joints**.

#### 1. Links (The Bones)
A link represents a rigid part of the robot (e.g., "head," "arm," "wheel").
It has three properties:
*   **Visual:** What it looks like (e.g., a blue cylinder, a mesh file like `arm.stl`).
*   **Collision:** Its physical shape for physics calculations (usually simpler than visual to save CPU). A complex hand mesh might just be a box for collision.
*   **Inertial:** Mass and Moment of Inertia (how hard it is to rotate). *Crucial for simulation accuracy.* If you set the mass of a wheel to 0.001kg but it's actually 1kg, the controller will fail.

#### 2. Joints (The Muscles)
A joint connects two links (Parent -> Child) and defines how they move.
Types:
*   **Revolute:** Rotates around an axis (like a hinge or elbow). Has limits (e.g., -90 to +90 degrees).
*   **Continuous:** Rotates forever (like a wheel).
*   **Prismatic:** Slides along an axis (like a drawer or linear actuator).
*   **Fixed:** Two parts are glued together (like a camera mounted on a head).

### Example URDF Snippet
```xml
<robot name="simple_bot">
  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
      <material name="blue"/>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Wheel Link -->
  <link name="right_wheel">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
    </visual>
    <!-- ... collision and inertial ... -->
  </link>

  <!-- Joint connecting Base to Wheel -->
  <joint name="base_to_right_wheel" type="continuous">
    <parent link="base_link"/>
    <child link="right_wheel"/>
    <origin xyz="0 -0.3 0" rpy="1.57 0 0"/> <!-- Position & Rotation -->
    <axis xyz="0 0 1"/> <!-- Axis of rotation -->
  </joint>
</robot>
```

## 3.4 SDF: Simulation Description Format

While URDF is standard for *describing* robots in ROS, Gazebo uses **SDF (Simulation Description Format)** internally. SDF can describe *worlds* (lighting, gravity, terrain), not just robots.
*   Gazebo can automatically convert URDF to SDF, but for complex simulations (friction coefficients, sensor plugins), you might need to add `<gazebo>` tags to your URDF.

## 3.5 Building a Simulation World

A "World" file (`.sdf`) defines the environment.
*   **Sun:** Directional light source.
*   **Ground Plane:** An infinite floor with friction.
*   **Models:** Tables, chairs, walls. Gazebo has a built-in library of models (Fuel) that you can drag and drop.

### Adding Sensors
To make the robot "see" in simulation, we add sensor plugins to the URDF.
Example: Adding a LiDAR.
```xml
<gazebo reference="lidar_link">
  <sensor name="lidar" type="ray">
    <pose>0 0 0 0 0 0</pose>
    <visualize>true</visualize>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>360</samples>
          <resolution>1</resolution>
          <min_angle>-3.14</min_angle>
          <max_angle>3.14</max_angle>
        </horizontal>
      </scan>
      <range>
        <min>0.10</min>
        <max>10.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="lidar_controller" filename="libgazebo_ros_ray_sensor.so">
      <ros>
        <remapping>~/out:=scan</remapping>
      </ros>
      <output_type>sensor_msgs/LaserScan</output_type>
    </plugin>
  </sensor>
</gazebo>
```
This XML tells Gazebo: "Simulate a laser ray sensor attached to `lidar_link`. Publish the data to the ROS topic `/scan`."

## 3.6 Spawning the Robot

We use a launch file to:
1.  **Start Gazebo:** `ros2 launch gazebo_ros gazebo.launch.py`
2.  **Publish Robot State:** Run `robot_state_publisher` (reads URDF, publishes transforms).
3.  **Spawn Entity:** Run the `spawn_entity.py` node provided by `gazebo_ros` to inject the URDF model into the running Gazebo world.

## 3.7 Introduction to Unity for Robotics

While Gazebo is great for physics, its graphics are dated. **Unity** is a professional game engine with photorealistic rendering.
*   **Unity Robotics Hub:** A set of tools to connect Unity to ROS 2.
*   **TCP Connector:** A node in Unity that talks to a node in ROS 2 over TCP/IP.
*   **URDF Importer:** A tool to import your robot URDF into Unity automatically.

**Use Case:** Human-Robot Interaction (HRI). If you are building a robot to work in a home, you want to simulate a beautiful, cluttered home with realistic lighting to test your computer vision algorithms. Unity is perfect for this.

## 3.8 Summary

In this chapter, we learned how to create a **Digital Twin**. We used URDF to describe the physical properties (visual, collision, inertial) of our robot and Joints to define its movement. We set up a simulation world in Gazebo and added virtual sensors (LiDAR) that publish real ROS 2 messages.

Now that we have a simulated robot that can "see" and "move," we need to give it a brain. In **Chapter 4**, we will explore the **NVIDIA Isaac Platform**, where we leverage GPU acceleration for advanced perception and training.
