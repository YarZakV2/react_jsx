function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li>
      <span>{isOnline ? "Online" : "Offline"}</span>
      <img src={avatar} alt={name} width="48" />
      <p>{name}</p>
    </li>
  );
}

export default function FriendList({ friends }) {
  return (
    <ul>
      {friends.map(friend => (
        <FriendListItem
          key={friend.id}
          avatar={friend.avatar}
          name={friend.name}
          isOnline={friend.isOnline}
        />
      ))}
    </ul>
  );
}