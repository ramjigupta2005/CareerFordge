import React from 'react'
import { industries } from '@/data/industries'
import OnBoardingForm from './_component/onboarding-form'
import { getUserOnboardingStatus } from '@/actions/user'
import { redirect } from 'next/navigation'
import { getIndustryInsights } from '@/actions/dashboard'

const OnboardingPage = async() => {
  //check if user has already onboarded
  const {isOnboarded}=await getUserOnboardingStatus()
  if(isOnboarded){
    redirect("/dashboard")

  }
  return <main>
    <OnBoardingForm industries={industries} /> 


  </main> 
  
}

export default OnboardingPage
