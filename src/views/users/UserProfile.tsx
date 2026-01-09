import UserProfileFullname from "./components/UserProfileFullname";
import UserProfileEmail from "./components/UserProfileEmail";
import UserProfilePassword from "./components/UserProfilePassword";

export default function UserProfile() {
    return (
        <>
            <UserProfileFullname />
            <UserProfileEmail />
            <UserProfilePassword />
        </>
    )
}
