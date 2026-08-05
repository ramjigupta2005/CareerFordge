"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const PerformanceChart = ({ assessments }) => {
    const chartData = assessments?.map((assessment) => ({
        date: format(new Date(assessment.createdAt), "MMM dd"),
        score: assessment.quizScore,
    })) ?? []

    return (
        <Card>
            <CardHeader>
                <CardTitle className="gradient-title text-3xl md:text-4xl">
                    Performance Trend
                </CardTitle>
                <CardDescription>
                    Your quiz scores over time
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className='h-[300px]'>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis domain={[0,100]} />
                            <Tooltip content={({active,payload})=>{
                                if(active && payload?.length){
                                    return (
                                        <div className='bg-background border rounded-lg p-2 shadow-md'>
                                            <p className='text-sm font-medium'>Score: {payload[0].value}%</p>
                                            <p className='text-xs text-muted-foreground'>{payload[0].payload.date}</p>
                                        </div>
                                    )
                                }
                            }}  />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="score"
                                stroke="var(--chart-1)"
                                strokeWidth={3}
                                dot={{ r: 4, fill: "var(--chart-1)" }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}

export default PerformanceChart
