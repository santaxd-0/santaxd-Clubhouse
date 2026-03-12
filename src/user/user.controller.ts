import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards} from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { PaginationDto } from "./dto/pagination.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CurrentUser } from "src/auth/decorators/current-user.decorator";
import { JWTAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { User } from "src/entities/user.entity";

@Controller("users")
export class UserController {
    constructor(private readonly userService: UserService) {}

    /* GET METHODS */

    @Get("me")
    @UseGuards(JWTAuthGuard)
    async getMe(@CurrentUser() user: any) {
        return user;
    }

    @Get()
    findAllUsers(@Query() paginationDto: PaginationDto) {
        return this.userService.findAll(paginationDto);
    }

    @Get(":id")
    findUserById(@Param("id") id: string) {
        return this.userService.findUserById(+id);
    }

    /* POST METHODS */
    @Post()
    createUser(@Body() user: CreateUserDto) {
        return this.userService.create(user);
    }

    // @Patch(":id")
    // @UseGuards(JWTAuthGuard)
    // updateUser(@Param("id") id: string, @Body() user: UpdateUserDto) {
    //     return this.userService.update(+id, user);
    // }

    @Patch(":id/restore")
    restoreUser(@Param("id") id: string) {
        return this.userService.restore(+id);
    }

    @Patch('me')
    @UseGuards(JWTAuthGuard)
    updateOwnProfile(
        @CurrentUser() user: User,
        @Body() updateUserDto: UpdateUserDto
    ) {
        return this.userService.update(user.id, updateUserDto);
    }

    @Delete(":id")
    @UseGuards(JWTAuthGuard)
    removeUser(@Param("id") id: string) {
        return this.userService.remove(+id);
    }
}