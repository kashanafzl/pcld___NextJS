import Footer from '@/Components/Footer/Footer'
import Mainsection from '@/Components/Mainsection/Mainsection'

import Modal from '@/Components/ModalComponent/Modal'
import Navbar from '@/Components/Navbar/Navbar'
import Client from '@/Components/Ourclient/Client'
import Subscribe from '@/Components/Subscribe/Subscribe'
import Testimonials from '@/Components/Testimonials/Testimonials'
import React from 'react'

function page() {
  return (
    <main>
      <Navbar />
      <Mainsection />
      <Modal/>
      <Client />
      <Testimonials />
      <Subscribe />
      <Footer />
    </main>
  )
}

export default page