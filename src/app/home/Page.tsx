import Layout from "../Layout";
import AboutPage from "../about/Page";
import InvestmentPage from "../investment/Page";

export default function HomePage() {
  return (
    <Layout>
      {(isDark) => (
        <>
          <AboutPage isDark={isDark} />
          <InvestmentPage />
        </>
      )}
    </Layout>
  );
}
