import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {

  const users = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=776&auto=format&fit=crop',
    intro: 'Prime customers who have access to bank credit and are satisfied with their current banking product, service, fees, and the overall experience they get daily.',
    tag: 'Satisfied'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    intro: 'Prime customers who have access to bank credit but are not satisfied with the service they currently receive, and are open to switching banks soon.',
    tag: 'Underserved'
  },
  {
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    intro: 'Customers from near-prime and sub-prime segments who have no access to bank credit and struggle to get basic banking products, loans, or cards from banks.',
    tag: 'Underbanked'
  },
  {
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60',
    intro: 'Customers who often compare banks and switch quickly when they find lower fees, better interest rates, or a smoother and faster mobile banking app experience.',
    tag: 'Switchers'
  },
  {
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=60',
    intro: 'Young customers with little or no credit history who need a simple first account, a starter card, easy spending controls, and tools to learn saving.',
    tag: 'Students'
  },
  {
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=60',
    intro: 'Self-employed customers with irregular monthly income who need flexible credit options, quick invoicing tools, and easy tax-ready records to manage their money with complete confidence.',
    tag: 'Freelancers'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1770674825941-7cd3f47a74db?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    intro: 'Retired customers with steady savings who value safe deposits, reliable human support, and simple digital banking without complexity, hidden charges, or confusing steps in transactions.',
    tag: 'Retirees'
  },
  {
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop&q=60',
    intro: 'Small business owners who need working capital, fast payments, and one simple place to manage both business and personal finances without juggling multiple banks or apps.',
    tag: 'Entrepreneurs'
  },
  {
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&auto=format&fit=crop&q=60',
    intro: 'Recent arrivals in the country who lack local credit history and need quick account opening, minimal paperwork, and easy international money transfers to support family.',
    tag: 'Newcomers'
  },
  {
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=60',
    intro: 'Tech-savvy customers who prefer doing everything on their phone and expect instant transfers, smart alerts, and personalised insights without ever visiting a physical bank branch.',
    tag: 'Digital-first'
  },
  ]

  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App