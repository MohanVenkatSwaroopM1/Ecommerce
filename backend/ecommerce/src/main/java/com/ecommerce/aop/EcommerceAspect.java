package com.ecommerce.aop;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

import lombok.extern.slf4j.Slf4j;

@Component
@Aspect
@Slf4j
public class EcommerceAspect {
	
	    @Pointcut("execution(* com.ecommerce.service..*(..))")
	    public void serviceMethods() {
	    }


	    @Pointcut("execution(* com.ecommerce.controller..*(..))")
	    public void controllerMethods() {
	    }

	    
	    @Pointcut("execution(* com.ecommerce.repository..*(..))")
	    public void repositoryMethods() {
	    }
	    
	    
	    @Before("serviceMethods()")
	    public void logBeforeServiceMethodExecution(JoinPoint joinPoint) {
	        String methodName = joinPoint.getSignature().getName();
	        Object[] methodArgs = joinPoint.getArgs();
	        log.info("Service Method {} is called with arguments: {}", methodName, methodArgs);
	    }
	    
	    @AfterReturning(pointcut = "serviceMethods()")
	    public void logAfterServiceMethodExecution(JoinPoint joinPoint) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Service Method {} has returned.", methodName);
	    }
	    
	    @AfterThrowing(pointcut = "serviceMethods()", throwing = "exception")
	    public void logAfterServiceMethodThrowing(JoinPoint joinPoint, Throwable exception) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Service Method {} has thrown an Exception -> {}", methodName, exception.getMessage());
	    }
	    @Before("controllerMethods()")
	    public void logBeforeControllerMethodExecution(JoinPoint joinPoint) {
	        String methodName = joinPoint.getSignature().getName();
	        Object[] methodArgs = joinPoint.getArgs();
	        log.info("Controller Method {} is called with arguments: {}", methodName, methodArgs);
	    }
	   
	    
	    @AfterReturning(pointcut = "controllerMethods()", returning = "result")
	    public void logAfterControllerMethodExecution(JoinPoint joinPoint, Object result) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Controller Method {} has returned.", methodName);
	    }
	    
	    
	    @AfterThrowing(pointcut = "controllerMethods()", throwing = "exception")
	    public void logAfterControllerMethodThrowing(JoinPoint joinPoint, Throwable exception) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Controller Method {} has thrown an Exception -> {}", methodName, exception.getMessage());
	    }

	    
	    @Before("repositoryMethods()")
	    public void logBeforeRepositoryMethodExecution(JoinPoint joinPoint) {
	        String methodName = joinPoint.getSignature().getName();
	        Object[] methodArgs = joinPoint.getArgs();
	        log.info("Repository Method {} is called with arguments: {}", methodName, methodArgs);
	    }

	    
	    @AfterReturning(pointcut = "repositoryMethods()", returning = "result")
	    public void logAfterRepositoryMethodExecution(JoinPoint joinPoint, Object result) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Repository Method {} has returned.", methodName);
	    }

	    
	    @AfterThrowing(pointcut = "repositoryMethods()", throwing = "exception")
	    public void logAfterRepositoryMethodThrowing(JoinPoint joinPoint, Throwable exception) {
	        String methodName = joinPoint.getSignature().getName();
	        log.info("Repository Method {} has thrown an Exception -> {}", methodName, exception.getMessage());
	    }

}
