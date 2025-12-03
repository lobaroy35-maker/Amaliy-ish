import { Header, Content, Footer, Product, Student, Numbers } from "./components";

 function Sinov() {
  return (
    <div>
      <Header />
      <Content />

      <Numbers />

      <h2>Mahsulotlar</h2>
      <Product name="iPhone 15" price="12000000" />
      <Product name="Samsung S24" price="10000000" />
      <Product name="MacBook Air" price="15000000" />
      <Product name="AirPods Pro" price="2500000" />
      <Product name="Apple Watch" price="4000000" />

      <h2>Studentlar</h2>
      <Student ism="Lobaroy" yosh="18" guruh="912-21" />
      <Student ism="Madina" yosh="17" guruh="811-22" />
      <Student ism="Avazbek" yosh="19" guruh="101-20" />

      <Footer />
    </div>
  );
}
export default Sinov;
