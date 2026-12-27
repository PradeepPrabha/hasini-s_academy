import { TypeHeading } from './TypeHeading'
import { ReactNode } from 'react'

export const Title = ({children}:{children:ReactNode}) => <TypeHeading as="h2" className="mb-6 text-center text-2xl font-bold text-navy md:text-3xl">{children}</TypeHeading>
