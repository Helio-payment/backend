import { Type } from '@nestjs/common';
import { UserEntity } from 'src/components/user/user.entity';

import { FindOptionsRelations } from 'typeorm';

///
/// Configurations
///

export interface RouteConfig<Req, Res> {
    name: string;
    method: string;
    is_admin: boolean;
    sign: boolean;
    user_relations?: FindOptionsRelations<UserEntity>;
    req_type: Type<Req> | undefined;
    res_type: Type<Res>;
}

export type RoutesConfig = {
    [key: string]: RouteConfig<any, any>;
};

