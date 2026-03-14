export default function Profile({ username, tag, location, avatar, stats }) {
  return (
    <div>
      <img src={avatar} alt={username} width="100" />
      <p>{username}</p>
      <p>@{tag}</p>
      <p>{location}</p>

      <ul>
        <li>Followers: {stats.followers}</li>
        <li>Views: {stats.views}</li>
        <li>Likes: {stats.likes}</li>
      </ul>
    </div>
  );
}