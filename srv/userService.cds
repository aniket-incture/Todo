using {my.user as user} from '../db/todo';

service userService{
    entity User as projection on user.User{
        ID,
        name,
        email,
        createdAt,
        modifiedAt,
    };
}
