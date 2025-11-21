import Choose from "@/components/SaulIntro"
import Field from "@/components/Field"
import Header from "@/components/Header"
import TopHome from "@/components/Welcome"
import Footer from "@/components/Footer"
const home = () => {
  return (
    <div className="bg-[seashell]">
      <Header/>
      <TopHome/>
      <Choose/>
      <Field/>
      <Footer/>
    </div>
  )
}

export default home