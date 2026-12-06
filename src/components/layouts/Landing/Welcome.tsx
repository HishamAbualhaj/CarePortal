import Title from "../../ui/Title";

function Welcome() {
  return (
    <>
      <div className="max-w-[992px] mx-auto text-center">
        <Title
          title="welcome to careportal"
          subtitle="Good care starts with a connection."
        />
        <div className="mx-auto mt-[22px] max-w-[700px] text-[15px] leading-[1.9] text-gray-600">
          Taking care of your health should feel a little easier. From your first
          checkup to finding the right specialist, we help you take the next step
          with information, support, and care that fits your life.
        </div>

      </div>
    </>
  );
}

export default Welcome;
