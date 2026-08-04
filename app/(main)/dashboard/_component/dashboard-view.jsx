"use client"
import { Brain, BriefcaseIcon, LineChart, TrendingDown, TrendingUp } from 'lucide-react'
import React from 'react'
import { format, formatDistanceToNow } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';




const DashboardView = ({ insights }) => {

  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,

  }))

  const getDemandLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case "high":
        return "bg-green-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getMarketOutlookinfo = (outLook) => {
    switch (outLook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-green-500" }
      case "neutral":
        return { icon: LineChart, color: "text-yellow-500" }
      case "negative":
        return { icon: TrendingDown, color: "text-red-500" }
      default:
        return { icon: LineChart, color: "text-gray-500" }

    }
  }

  const OutlookIcon = getMarketOutlookinfo(insights.marketOutlook).icon
  const OutlookColor = getMarketOutlookinfo(insights.marketOutlook).color
  const lastUpdated = format(new Date(insights.lastUpdated), "dd/MM/yyyy")
  const nextUpdateDistance = formatDistanceToNow(new Date(insights.nextUpdated), { addSuffix: true })

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <Badge variant="outline">Last Updated: {lastUpdated}</Badge>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>

        <Card>
          <CardHeader className='flex item-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Market Outlook</CardTitle>
            <OutlookIcon className={`h-4 w-4 ${OutlookColor}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.marketOutlook}</div>
            <p className="text-xs text-muted-foreground">Next update {nextUpdateDistance}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex item-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Industry Growth</CardTitle>
            <TrendingUp className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.growthRate.toFixed(1)}%</div>
            <Progress value={insights.growthRate} className='mt-2' />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex item-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Demand level</CardTitle>
            <BriefcaseIcon className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{insights.demandLevel}</div>
            <div className={`h-2 w-full rounded-full mt-2 ${getDemandLevelColor(insights.demandLevel)}`}></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex item-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Market Outlook</CardTitle>
            <Brain className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {insights.topSkills.map((skill) => (
                <Badge key={skill} variant='secondary'>{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Salary Ranges by Role</CardTitle>
          <CardDescription>
            Displaying minimum, median, and maximum salaries (in thousands)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='h-[400px]'>
            <ResponsiveContainer>
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis width="auto" />
                <Tooltip content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-lg p-2 shadow-md">
                        {payload.map((item) => (
                          <p key={item.name} className="text-sm">
                            {item.name}: ${item.value}K
                          </p>
                        ))}
                      </div>
                    );
                  }
                  return null;
                }} />
                <Legend />
                <Bar dataKey="min" fill="#94a3b8" name='Min Salary (K)' />
                <Bar dataKey="median" fill="#64748b" name='Median Salary (K)' />
                <Bar dataKey="max" fill="#475569" name='Max Salary (K)' />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Key Industry Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Key Industry Trends</CardTitle>
            <CardDescription>
              Current trends shaping the industry
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ul className="space-y-3">
              {insights.keyTrends?.map((trend, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <span className="text-sm">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Recommended Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended Skills</CardTitle>
            <CardDescription>
              Skills to focus on for career growth
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills?.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}

export default DashboardView
