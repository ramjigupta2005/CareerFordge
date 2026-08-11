import React from 'react'
import CoverLetterList from './_components/cover-letter-list'
import { getCoverLetters } from '@/actions/cover-letter'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus } from 'lucide-react'

const AICoverLettersPage = async () => {

  const coverLetters = await getCoverLetters()

  return (
    <div className=''>
      <div className='flex flex-cols md:flex-row items-center justify-between gap-2 mb-5'>
        <h1 className='text-6xl font-bold gradient-title font'>My Cover Letters</h1>
        <Link href='/ai-cover-letter/new'>
          <Button>
            <Plus className='h-4 w-4 mr-2' />
            Create New
          </Button>
        </Link>
      </div>

      <CoverLetterList coverLetters={coverLetters} />
    </div>
  )
}

export default AICoverLettersPage
