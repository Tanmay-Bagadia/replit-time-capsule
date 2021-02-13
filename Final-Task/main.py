from controller import Robot, DistanceSensor, Motor  #
from controller import Camera
from vehicle import Driver
import cv2
"""
OpenCV-Python is a library of Python bindings designed to solve computer vision problems. cv2. imread() method loads an image from the specified file.
"""
import numpy
"""
NumPy is a Python library used for working with arrays. It also has functions for working in domain of linear algebra, fourier transform, and matrices. NumPy was created in 2005 by Travis Oliphant. It is an open source project and you can use it freely. NumPy stands for Numerical Python. 
"""
TIMESTEP = 16  #timestep = int(driver.getBasicTimeStep())

MAX_SPEED = 6.28  # This is the maxSpeed of the robot e-puck in which it can move

robot = Robot()  #Initialize Robot Object

LINE_FOLLOW = 1
"""
Initialize Line follow variable and give it value as 1 so that later we can
change mode from wall following to line following if needed          
"""
WALL_FOLLOW = 0
"""
Initialize wall follow variable and give it value as 0 so that later we can
change mode from line following to wall following if needed            
"""

bot_mode = WALL_FOLLOW
"""
Initialize bot_mode as a variavble so that we can afterwards switch the mode easitly by typing some if statements      

We will be using this as an triggered variable when the robot reaches the red zone so that it can switch into Line following mode.
"""

WF_psNames = ['ps0', 'ps1', 'ps2', 'ps3', 'ps4', 'ps5', 'ps6', 'ps7']
"""
psNames is the variable in which we are storing the sensors in an array of list which we will be using
in wall following
"""
"""
Note : Sensors here are used for wall Foloowing.
"""
WF_ps6 = robot.getDistanceSensor('ps6')  #Initialize ps6 and sensor for robot
WF_ps6.enable(TIMESTEP)  #Enable ps6 sensor using timestep as a parameter

# Initialize Camera
camera = Camera('camera')  #Initialize camera in a variable name camera
camera.enable(TIMESTEP)  #Enable camera with timestep similar to other sensor
LF_height = camera.getHeight(
)  #get height in a camera and store it in a variable name height
LF_width = camera.getWidth(
)  #get width in a camera and store it in a variable name width
leftMotor = robot.getMotor(
    'left wheel motor')  #Initialize left wheel motor of the robot
rightMotor = robot.getMotor(
    'right wheel motor')  #Initialize right wheel motor of the robot
leftMotor.setPosition(
    float('inf')
)  #set position of the left wheel motor to infinity so the robot moves infinity
rightMotor.setPosition(
    float('inf')
)  #set position of the right wheel motor to infinity so the robot moves infinity
leftSpeed = 0.0
rightSpeed = 0.0
leftMotor.setVelocity(leftSpeed)  #set left wheel speed to 0 radians.
rightMotor.setVelocity(rightSpeed)  #set right wheel speed to 0 radians.
"""
The below four lines of code i.e line no. 60 - 63 are for line following.
"""
LF_height_roi = int(
    LF_height /
    6)  #Defining the height on the basis of region of interest(roi).
LF_roi_y_start = int(
    LF_height / 6
)  #defining the starting point of y coordinate on the basis of region of interest(roi).
LF_roi_y_end = LF_roi_y_start + LF_height_roi  #defining the ending point of y coordinate on the basis of region of interest(roi).
LF_norm_err = 0


def stop_motors():
    """
    This function will stop the motors.
    """
    leftMotor.setVelocity(0)
    rightMotor.setVelocity(0)
    robot.step(2)
    # stop motors


def wall_following():
    """
    This function will be used in detection of wall and actuate the robot on the basis of the value of sensor readings and the distance from the wall
    """
    WF_psValue6 = WF_ps6.getValue(
    )  #Get value from the sensor readings of ps6 distance sensor
    WF_dist_max = 255

    # print("psValue[6]:",str( psValue6))#Print the value of ps6 sensor to debug

    WF_dist_inv = WF_psValue6  #Distance inverse will have the value of variable psValue6
    WF_dist = WF_dist_max - WF_dist_inv  #Get distance using the difference of the dist_max and dist_inv
    # print("Dist:" + str(dist))#Print Distance to debug

    WF_min_dist = 40  #Minimum Distance from the wall
    WF_max_dist = 200  #Maximum Distance from the wall

    WF_set_dist = (
        WF_max_dist + WF_min_dist
    ) / 2  #Set an imaginary variable which will have the averge of the sum of maximum distance and minimum distance
    WF_err = WF_dist - WF_set_dist  #error is difference between the distance and set distance.

    WF_min_err = WF_min_dist - WF_set_dist  #It is difference between minimum distance and set distance
    WF_max_err = WF_max_dist - WF_set_dist  #It is difference between maximum distance and set distance

    WF_Kp = (
        0.25 * MAX_SPEED
    ) / WF_max_err  #Kp is a constant which reacts according to the maximum error
    WF_w = WF_Kp * WF_err  # w or omega is the turning velocity of the robot
    WF_v = 0.7 * MAX_SPEED  # v or velocity is the velocity on with robot will actuate

    WF_leftSpeed = WF_v - WF_w  #leftspeed is velocity - turning velocity
    WF_rightSpeed = WF_v + WF_w  #rightspeed is sum of velocity + turning velocity
    """
    Now we would have a cap for the robot for not exceeding its max speed which is 6.28 r/s.
    """
    """
    If the leftSpeed or rightSpeed is exceeded than it would set its leftSpeed or rightSpeed as max speed of the robot
    """
    if WF_leftSpeed > MAX_SPEED:
        WF_leftSpeed = MAX_SPEED

    if WF_rightSpeed > MAX_SPEED:
        WF_rightSpeed = MAX_SPEED

    leftMotor.setVelocity(
        WF_leftSpeed
    )  #Set velocity of the left wheel motor as value of variable leftSpeed
    rightMotor.setVelocity(
        WF_rightSpeed
    )  #Set velocity of the right wheel motor as value of variable rightSpeed


def line_following():
    """
    This function will be used to detect the ine and actuate according to the image taken from the camera of robot. 
    """
    LF_data = camera.getImage()
    #This variable will be used to get the image from the camera of the robot.
    LF_frame = numpy.frombuffer(LF_data, numpy.uint8).reshape(
        (camera.getHeight(), camera.getWidth(), 4))
    """
    This variable will be using numpy library to work with array. So it will have the parameter as the image got from the camera and also we will be using reshape function which will be used to give a new shape to an array without changing its data.
    Also we will be passing camera.getHeight(), camera.getwidth() function to get the height and width of the image from the camera.
    """
    """
    So now here is the explanation of what numpy.frombuffer() do:
    numpy. frombuffer() function interpret a buffer as a 1-dimensional array. ... buffer : [buffer_like] An object that exposes the buffer interface. dtype : [data-type, optional] Data-type of the returned array, default data-type is float.
   """
    LF_crop_frame = LF_frame[
        LF_roi_y_start:LF_roi_y_end, 0:
        LF_width]  #Now, we will be using a crop image from the camera as the line is gonna be same everytime so to make our process faster we will use it. So we will have the frame in which we will crop the image by using  region of interest the variables.
    LF_gray = cv2.cvtColor(
        LF_crop_frame, cv2.COLOR_BGR2GRAY
    )  #Gray will be using the OpenCV library to convert the pixels of the cropped image into gray color.
    _, LF_threshold = cv2.threshold(
        LF_gray, 200, 255, cv2.THRESH_BINARY_INV
    )  #We will use threshold to convert the gray image to binary image (black and white). In threshold, it is to use each pixel value is compared with the threshold value. If the pixel value is smaller than the threshold, it is set to 0, otherwise, it is set to a maximum value (generally 255).
    LF_contours, _ = cv2.findContours(LF_threshold, cv2.RETR_TREE,
                                      cv2.CHAIN_APPROX_SIMPLE)
    """
    'contours' is a Python list of all the contours in the image. Each individual contour is a Numpy array of (x, y) coordinates of boundary points of the object. Above, we see that contours are the boundaries of a shape with the same intensity. It stores the (x, y) coordinates of the boundary of a shape. 
    We will use cv2.findContours() function to find the contour in which we will use threshold so that its easier to find contours.
    """

    if len(LF_contours) > 0:  # if more than zero contours were found
        # Line may be found (Contour detected)
        # Estimate Error based on Centroid of the biggest contour
        max_contour = max(LF_contours, key=cv2.contourArea)  #

        M = cv2.moments(max_contour)

        if M['m00'] != 0:
            cx = int(M["m10"] / M["m00"])
            LF_err = cx - (LF_width / 2)
            LF_norm_err = LF_err / (LF_width / 2)
            LF_kp = .1 * MAX_SPEED

            # unicycle model
            LF_v = .9 * MAX_SPEED
            LF_w = LF_kp * LF_err

            # differential drive model
            LF_rightSpeed = LF_v - LF_w
            LF_leftSpeed = LF_v + LF_w

            # Cap
            if LF_leftSpeed > MAX_SPEED:
                LF_leftSpeed = MAX_SPEED
            if LF_rightSpeed > MAX_SPEED:
                LF_rightSpeed = MAX_SPEED

            leftMotor.setVelocity(LF_leftSpeed)
            rightMotor.setVelocity(LF_rightSpeed)

        else:
            stop_motors()
    else:
        stop_motors()


while robot.step(TIMESTEP) != -1:
    data = camera.getImage()
    frame = numpy.frombuffer(data, numpy.uint8).reshape(
        (camera.getHeight(), camera.getWidth(), 4))
    y_sample = int(LF_height / 3)
    sample = frame[y_sample, 0:LF_width]

    [B, G, R, _] = sample.mean(axis=0)
    diff_thresh = 50
    if R - G > diff_thresh and R - B > diff_thresh:
        #the bot is in the red zone
        print("red zone")
        #line following code goes here
        bot_mode = LINE_FOLLOW
        print("Botmode:", bot_mode)

    if bot_mode == WALL_FOLLOW:
        #wall following code goes here
        wall_following()
    if bot_mode == LINE_FOLLOW:
        #line following code goes here
        line_following()
