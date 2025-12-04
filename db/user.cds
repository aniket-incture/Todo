using {cuid,managed} from '@sap/cds/common';

namespace my.user;

entity User : cuid, managed {
    name : String;
    @assert.unique
    email : String;
    password : String;
}
                
