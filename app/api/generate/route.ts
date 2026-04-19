import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { platform, functionality, sensors, communication, powerSource, pinRequirements, libraries } = await req.json();

    const prompt = `You are an expert embedded systems programmer specializing in Arduino and ESP32 firmware development. Generate production-ready Arduino/ESP32 code snippets from functional descriptions.

**Project Requirements:**
- Platform: ${platform || 'ESP32'}
- Functionality: ${functionality || 'Sensor data collection and WiFi upload'}
- Sensors/Peripherals: ${sensors || 'DHT22 temperature/humidity sensor'}
- Communication: ${communication || 'WiFi (MQTT)'}
- Power Source: ${powerSource || 'USB or 5V regulator'}
- Pin Requirements: ${pinRequirements || 'Standard Arduino pins'}
- Preferred Libraries: ${libraries || 'PubSubClient, DHT'}

Generate complete, production-ready code including:

## 1. Complete Functional Code
Provide full Arduino/ESP32 sketch with:
- Proper pin definitions and configuration
- Sensor initialization routines
- Main loop with proper timing
- WiFi/MQTT connection handling
- Error handling and recovery
- Deep sleep / power management (if applicable)

## 2. Configuration Section
- WiFi credentials (placeholders)
- MQTT broker settings
- Sensor calibration constants
- Timing intervals

## 3. Helper Functions
- WiFi connection with retry logic
- MQTT publish with QoS options
- Sensor reading with validation
- Watchdog timer setup

## 4. Platform-Specific Notes
For ${platform}:
- Board manager settings
- Required library installations
- Upload speed and settings
- Memory optimization tips

## 5. Wiring Diagram Description
Text description of wiring connections:
- Power connections (3.3V/5V/GND)
- I2C/SPI signal connections
- Analog sensor pin assignments
- Communication bus connections

## 6. Testing & Debugging
- Serial monitor output format
-常见错误和解决方法
- Serial output examples

Include complete, compilable code with proper indentation, comments explaining key sections, and realistic values. Use modern C++ practices suitable for ${platform}.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: 'You are an expert embedded systems programmer for Arduino and ESP32.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${response.status}` }, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No response generated.';

    return NextResponse.json({ result: content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}