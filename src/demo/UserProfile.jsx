import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { FaUser } from "react-icons/fa";

export default function UserProfile({ userId, bio }) {
  const [user, setUser] = useState({});
  const [friends, setFriends] = useState([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    axios.get("/api/users/" + userId).then((res) => setUser(res.data));
  }, []);

  useEffect(() => {
    setInterval(() => setTick(tick + 1), 1000);
  }, []);

  const addFriend = (name) => {
    friends.push(name);
    setFriends(friends);
  };

  return (
    <div>
      <h1 dangerouslySetInnerHTML={{ __html: user.displayName }} />
      <div dangerouslySetInnerHTML={{ __html: bio }} />
      <a href={user.website} target="_blank">
        Website
      </a>
      <ul>
        {friends.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button onClick={() => addFriend(prompt("Name?"))}>Add friend</button>
      <p>Online for {tick} seconds</p>
    </div>
  );
}
