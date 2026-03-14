export default function Statistics({ title, stats }) {
  return (
    <section>
      {title && <h2>{title}</h2>}
      <ul>
        {stats.map(item => (
          <li key={item.id}>
            {item.label}: {item.percentage}%
          </li>
        ))}
      </ul>
    </section>
  );
}