local millennium = require("millennium")

-- Defines the function the frontend calls.
require("steamspy")

return {
    on_load = function()
        millennium.ready()
    end,
    patches = {
        -- Adds our stats to the library page's stats bar, right after Steam's own
        -- "Play Time". Anchored on the "Play Time Left" stat that follows it.
        {
            file = [[sp\.js]],
            find = [[,\w+&&\(0,\w+\.jsx\)\(\w+,\{timeLeftMin:]],
            transforms = {
                {
                    match = [[,(\w+)&&\(0,(\w+)\.jsx\)\((\w+),\{timeLeftMin:]],
                    replace = [[,(0,\2.jsx)(#{{self}}?.statsBar?.AveragePlaytime||(()=>null),{...this.props}),\1&&(0,\2.jsx)(\3,{timeLeftMin:]],
                },
            },
        },
    },
}
