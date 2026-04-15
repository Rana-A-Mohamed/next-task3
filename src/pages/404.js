import ErrorUI from "@/components/Error";

function NotFound() {
  return (
    <div>
      <ErrorUI />
    </div>
  );
}

NotFound.getLayout = function getLayout(page) {
  return page;
};

export default NotFound;
