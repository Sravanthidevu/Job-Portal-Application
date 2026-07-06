package com.jobportal.utility;

public class Data {
	public static String getMessageBody(String otp,String name) {
		return "<!DOCTYPE html>" +
		        "<html lang='en'>" +
		        "<head>" +
		        "<meta charset='UTF-8'>" +
		        "<meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
		        "<title>OTP Verification</title>" +
		        "<style>" +
		        "body{font-family:Arial,sans-serif;background-color:#f4f4f4;margin:0;padding:20px;}" +
		        ".container{max-width:600px;margin:auto;background:#ffffff;text-align:center;border:1px solid #e0e0e0;}" +
		        ".header{background-color:#4CAF50;color:white;padding:25px;font-size:28px;font-weight:bold;}" +
		        ".content{padding:40px 30px;color:#555555;}" +
		        ".otp{color:#4CAF50;font-size:36px;font-weight:bold;margin:20px 0;}" +
		        ".footer{margin-top:30px;font-size:12px;color:#999999;}" +
		        "</style>" +
		        "</head>" +
		        "<body>" +
		        "<div class='container'>" +
		        "<div class='header'>Your OTP Code</div>" +
		        "<div class='content'>" +
		        "<p>Hello "+name+",</p>" +
		        "<p>We have received a request to verify your email address. Your OTP code is:</p>" +
		        "<div class='otp'>" + otp + "</div>" +
		        "<p>This OTP code is valid for 10 minutes. If you did not request this, please ignore this email.</p>" +
		        "<p>Thank you for using our service!</p>" +
		        "<div class='footer'>© 2026 JobHook. All rights reserved.</div>" +
		        "</div>" +
		        "</div>" +
		        "</body>" +
		        "</html>";
	}
}
