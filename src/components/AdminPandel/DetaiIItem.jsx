const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-sm font-semibold text-gray-500">{label}</p>
    <p className="text-lg text-gray-800">{value || "N/A"}</p>
  </div>
);

export default DetailItem;
