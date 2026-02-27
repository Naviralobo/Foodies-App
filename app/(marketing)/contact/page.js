import SubHeading from "../../components/SubHeading";

export default function ContactUsPage() {
  return (
    <div className="text-center">
      <SubHeading>Contact Us</SubHeading>
      <p className="mt-4 text-2xl italic">
        Have questions or want to share your feedback? We'd love to hear from
        you!
      </p>
      <p className="mt-4 text-2xl italic">
        Email us at: <a className='text-blue-500 hover:underline' href="mailto:majel.josephine@gmail.com">majel.josephine@gmail.com</a>
      </p>
    </div>
  );
}
