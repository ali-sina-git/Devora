import Header from "@/src/components/layout/header";
import Footer from "@/src/components/layout/footer";

const HomeLayout = ({ children, }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  )
}

export default HomeLayout;