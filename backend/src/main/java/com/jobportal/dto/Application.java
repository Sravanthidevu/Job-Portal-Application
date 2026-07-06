package com.jobportal.dto;



import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Application {
	private Long id;
	private Long applicantId;
	private ApplicationStatus applicationStatus;
	
}
