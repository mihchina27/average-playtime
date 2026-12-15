local http = require("http")
local json = require("json")

---@class PlaytimeResult
---@field ok boolean False if SteamSpy could not be reached or gave a bad answer
---@field average integer Mean playtime in minutes, 0 if unknown
---@field median integer Median playtime in minutes, 0 if unknown

local FAILED = { ok = false, average = 0, median = 0 }

---@ffi
---Get other players' playtime for a game from SteamSpy.
---@param app_id integer
---@return PlaytimeResult
function GetPlaytime(app_id)
    if type(app_id) ~= "number" or app_id < 1 or app_id ~= math.floor(app_id) then
        return FAILED
    end

    local url = string.format("https://steamspy.com/api.php?request=appdetails&appid=%d", app_id)
    local response = http.get(url, { timeout = 15, user_agent = "average-playtime-plugin/1.0" })
    if not response or response.status ~= 200 then
        return FAILED
    end

    local parsed, data = pcall(json.decode, response.body)
    if not parsed or type(data) ~= "table" then
        return FAILED
    end

    -- A different id comes back (999999) when a developer asked for their data to be hidden
    if tonumber(data.appid) ~= app_id then
        return { ok = true, average = 0, median = 0 }
    end

    return {
        ok = true,
        average = tonumber(data.average_forever) or 0,
        median = tonumber(data.median_forever) or 0,
    }
end
