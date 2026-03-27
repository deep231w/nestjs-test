import { Body, Controller ,Get, Param, Post, Put, Query} from '@nestjs/common';
import { CreateProfile } from './dto/Create-Profile.dto';
import { UpdateProfile } from './dto/Update-Profile.dto';

@Controller('users')
export class UsersController {
    @Get()
    findAll(@Query('age') age:number){
        return[{age}];
    }

    @Get('name')
    GetName(){
        return ('deep')
    }

    @Post('/create')
    CreatUser(@Body() CreateProfileDto:CreateProfile){
        return {
            name:CreateProfileDto.name,
            age:CreateProfileDto.age,
            message:"profile created"
        }
    }

    @Put('/update/:id')
    UpdateProfile(@Param('id') id:string,  @Body() UpdateProfileDto:UpdateProfile){
        return{
            id:id,
            name:UpdateProfileDto.name,
            age:UpdateProfileDto.age,
            message:"profile updated"
        }
    }

    @Get(':id')
    GetUser(@Param('id') id:string){
        return (`User profile for id is :${id}`);
    }
}
