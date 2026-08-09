const SamuraiList = ({ samurais, onDelete }) => {
  return (
    <ul>
      {samurais.map((samurai) => (
        <li key={samurai.id}>
          {samurai.name} — {samurai.clan} — {samurai.weapon}{" "}
          <button onClick={() => onDelete(samurai.id)}>delete</button>
        </li>
      ))}
    </ul>
  );
};

export default SamuraiList;
