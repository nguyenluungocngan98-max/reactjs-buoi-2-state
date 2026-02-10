function ListGlasses({ data, onSelect }) {
  return (
    <div className="mt-10 bg-white p-5 rounded">
      <div className="grid grid-cols-6 gap-4">
        {data.map((glass) => (
          <img
            key={glass.id}
            src={glass.url}
            alt={glass.name}
            className="cursor-pointer border p-2 hover:border-orange-500"
            onClick={() => onSelect(glass)}
          />
        ))}
      </div>
    </div>
  );
}

export default ListGlasses;